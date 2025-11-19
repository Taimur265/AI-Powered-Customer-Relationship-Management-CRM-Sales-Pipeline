import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/prisma"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { projectId, reportType, audience, tone } = body

    // Fetch project data
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        client: true,
        tasks: {
          include: {
            assignee: {
              select: { name: true },
            },
          },
        },
        milestones: true,
        risks: true,
        timeEntries: {
          where: {
            startTime: {
              gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
            },
          },
        },
      },
    })

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 })
    }

    // Calculate metrics
    const totalTasks = project.tasks.length
    const completedTasks = project.tasks.filter(t => t.status === "DONE").length
    const inProgressTasks = project.tasks.filter(t => t.status === "IN_PROGRESS").length
    const totalHours = project.timeEntries.reduce((sum, entry) => sum + entry.duration, 0) / 60
    const completedMilestones = project.milestones.filter(m => m.status === "COMPLETED").length

    const prompt = `Generate a ${reportType} status report for the following project:

Project: ${project.name}
Client: ${project.client?.name || "Internal"}
Status: ${project.status}
Progress: ${project.progressPercentage}%
Health Score: ${project.healthScore}/100

Timeline:
- Start Date: ${project.startDate}
- Target End: ${project.endDate}
- Days Remaining: ${project.endDate ? Math.ceil((new Date(project.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : "N/A"}

Tasks Summary:
- Total: ${totalTasks}
- Completed: ${completedTasks}
- In Progress: ${inProgressTasks}
- To Do: ${totalTasks - completedTasks - inProgressTasks}

Milestones:
- Total: ${project.milestones.length}
- Completed: ${completedMilestones}

Time Logged (Last 7 days): ${totalHours.toFixed(1)} hours

Active Risks:
${project.risks.filter(r => r.status !== "RESOLVED").map(r => `- ${r.title} (${r.probability} probability, ${r.impact} impact)`).join("\n") || "No active risks"}

Upcoming tasks this week:
${project.tasks
  .filter(t => t.status !== "DONE" && t.dueDate && new Date(t.dueDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  .map(t => `- ${t.title} (Due: ${t.dueDate}, Assignee: ${t.assignee?.name || "Unassigned"})`)
  .join("\n") || "No tasks due this week"}

Generate the report for: ${audience}
Tone: ${tone}

The report should include:
1. Executive summary (2-3 sentences)
2. Progress highlights (bullet points)
3. Upcoming milestones/tasks
4. Items needing attention
5. Next steps

Format the response as HTML that can be displayed directly. Use appropriate headings and styling.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are a professional project manager creating clear, concise status reports.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const report = completion.choices[0].message.content

    return NextResponse.json({ report })
  } catch (error) {
    console.error("Error generating status report:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
