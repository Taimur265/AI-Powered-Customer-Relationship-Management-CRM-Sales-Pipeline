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
    const taskId = searchParams.get("taskId")
    const startDate = searchParams.get("startDate")
    const endDate = searchParams.get("endDate")

    const where: any = {
      userId: session.user.id,
    }

    if (projectId) {
      where.projectId = projectId
    }

    if (taskId) {
      where.taskId = taskId
    }

    if (startDate && endDate) {
      where.startTime = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      }
    }

    const timeEntries = await prisma.timeEntry.findMany({
      where,
      include: {
        project: {
          select: { id: true, name: true, color: true },
        },
        task: {
          select: { id: true, title: true },
        },
      },
      orderBy: { startTime: "desc" },
    })

    return NextResponse.json(timeEntries)
  } catch (error) {
    console.error("Error fetching time entries:", error)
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
      taskId,
      startTime,
      endTime,
      duration,
      description,
      isBillable,
    } = body

    const timeEntry = await prisma.timeEntry.create({
      data: {
        userId: session.user.id,
        projectId,
        taskId,
        startTime: new Date(startTime),
        endTime: endTime ? new Date(endTime) : null,
        duration: duration || 0,
        description,
        isBillable: isBillable !== false,
        isRunning: !endTime,
      },
      include: {
        project: {
          select: { id: true, name: true, color: true },
        },
        task: {
          select: { id: true, title: true },
        },
      },
    })

    // Update task actual hours if linked to a task
    if (taskId && duration) {
      await prisma.task.update({
        where: { id: taskId },
        data: {
          actualHours: {
            increment: duration / 60, // Convert minutes to hours
          },
        },
      })
    }

    return NextResponse.json(timeEntry, { status: 201 })
  } catch (error) {
    console.error("Error creating time entry:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
