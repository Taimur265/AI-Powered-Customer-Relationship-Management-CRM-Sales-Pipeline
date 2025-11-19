import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import prisma from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const projectId = searchParams.get("projectId")
    const status = searchParams.get("status")
    const assigneeId = searchParams.get("assigneeId")
    const priority = searchParams.get("priority")

    const where: any = {}

    if (projectId) {
      where.projectId = projectId
    } else {
      // Only show tasks from user's projects
      where.project = {
        OR: [
          { ownerId: session.user.id },
          { teamMembers: { some: { userId: session.user.id } } },
        ],
      }
    }

    if (status) {
      where.status = status
    }

    if (assigneeId) {
      where.assigneeId = assigneeId
    }

    if (priority) {
      where.priority = priority
    }

    const tasks = await prisma.task.findMany({
      where,
      include: {
        project: {
          select: { id: true, name: true, color: true },
        },
        phase: {
          select: { id: true, name: true },
        },
        assignee: {
          select: { id: true, name: true, email: true, image: true },
        },
        creator: {
          select: { id: true, name: true, email: true, image: true },
        },
        checklists: true,
        _count: {
          select: { subtasks: true, comments: true, timeEntries: true },
        },
      },
      orderBy: [{ priority: "desc" }, { dueDate: "asc" }],
    })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error("Error fetching tasks:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      projectId,
      phaseId,
      parentTaskId,
      assigneeId,
      title,
      description,
      status,
      priority,
      startDate,
      dueDate,
      estimatedHours,
      tags,
      isBillable,
      checklists,
    } = body

    const task = await prisma.task.create({
      data: {
        projectId,
        phaseId,
        parentTaskId,
        assigneeId,
        creatorId: session.user.id,
        title,
        description,
        status: status || "TODO",
        priority: priority || "MEDIUM",
        startDate: startDate ? new Date(startDate) : null,
        dueDate: dueDate ? new Date(dueDate) : null,
        estimatedHours,
        tags: tags || [],
        isBillable: isBillable !== false,
        checklists: checklists?.length
          ? {
              create: checklists.map((item: any, index: number) => ({
                title: item.title,
                order: index,
              })),
            }
          : undefined,
      },
      include: {
        project: {
          select: { id: true, name: true, color: true },
        },
        phase: {
          select: { id: true, name: true },
        },
        assignee: {
          select: { id: true, name: true, email: true, image: true },
        },
        creator: {
          select: { id: true, name: true, email: true, image: true },
        },
        checklists: true,
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId: session.user.id,
        projectId,
        entityType: "Task",
        entityId: task.id,
        action: "created",
        details: { title: task.title },
      },
    })

    // Create notification for assignee
    if (assigneeId && assigneeId !== session.user.id) {
      await prisma.notification.create({
        data: {
          userId: assigneeId,
          type: "TASK_ASSIGNED",
          title: "New Task Assigned",
          message: `You have been assigned to "${task.title}"`,
          link: `/tasks/${task.id}`,
        },
      })
    }

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error("Error creating task:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
