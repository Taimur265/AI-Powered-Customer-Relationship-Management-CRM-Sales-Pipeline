import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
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
    const {
      projectName,
      projectType,
      description,
      deliverables,
      startDate,
      deadline,
      teamMembers,
      methodology,
      budget,
    } = body

    const prompt = `You are an expert project manager. Generate a detailed project plan for the following project:

Project Name: ${projectName}
Project Type: ${projectType}
Description: ${description}
Key Deliverables: ${deliverables.join(", ")}
Start Date: ${startDate}
Deadline: ${deadline}
Team: ${teamMembers.map((m: any) => `${m.name} (${m.role}, ${m.hoursPerDay}hrs/day)`).join(", ")}
Methodology: ${methodology}
Budget: ${budget || "Not specified"}

Generate a comprehensive project plan in JSON format with the following structure:
{
  "feasibility": {
    "assessment": "string (Achievable/Tight/At Risk)",
    "availableDays": number,
    "workingDays": number,
    "estimatedHours": number,
    "riskFactors": ["string"],
    "recommendations": "string"
  },
  "phases": [
    {
      "name": "string",
      "duration": number (days),
      "startDate": "YYYY-MM-DD",
      "endDate": "YYYY-MM-DD",
      "effort": number (hours),
      "milestone": "string",
      "deliverables": ["string"],
      "tasks": [
        {
          "title": "string",
          "description": "string",
          "estimatedHours": number,
          "assignee": "string (team member name)",
          "priority": "LOW|MEDIUM|HIGH|URGENT",
          "dependencies": ["string (task titles)"]
        }
      ]
    }
  ],
  "resourceAllocation": {
    "teamMember": {
      "weeks": [
        { "week": number, "hours": number, "tasks": ["string"] }
      ]
    }
  },
  "budgetEstimate": {
    "breakdown": [
      { "category": "string", "hours": number, "rate": number, "amount": number }
    ],
    "subtotal": number,
    "contingency": number,
    "total": number
  },
  "risks": [
    {
      "title": "string",
      "probability": "LOW|MEDIUM|HIGH",
      "impact": "LOW|MEDIUM|HIGH",
      "mitigation": "string"
    }
  ],
  "recommendations": ["string"]
}

Important considerations:
- Use Pakistani work week (Monday-Saturday) unless specified otherwise
- Consider typical Pakistani holidays
- Be realistic with time estimates based on the team size
- Add appropriate buffer time
- Focus on the specific project type requirements

Return ONLY valid JSON, no additional text.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "You are an expert project manager specializing in software development and digital projects. You create detailed, realistic project plans.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
      response_format: { type: "json_object" },
    })

    const planText = completion.choices[0].message.content

    if (!planText) {
      return NextResponse.json(
        { error: "Failed to generate plan" },
        { status: 500 }
      )
    }

    const plan = JSON.parse(planText)

    return NextResponse.json(plan)
  } catch (error) {
    console.error("Error generating project plan:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
