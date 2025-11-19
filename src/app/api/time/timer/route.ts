import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import prisma from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

// Start a timer
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { projectId, taskId, description } = body

    // Check if there's already a running timer
    const runningTimer = await prisma.timeEntry.findFirst({
      where: {
        userId: session.user.id,
        isRunning: true,
      },
    })

    if (runningTimer) {
      return NextResponse.json(
        { error: "Timer already running", timerId: runningTimer.id },
        { status: 400 }
      )
    }

    const timeEntry = await prisma.timeEntry.create({
      data: {
        userId: session.user.id,
        projectId,
        taskId,
        startTime: new Date(),
        duration: 0,
        description,
        isRunning: true,
        isBillable: true,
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

    return NextResponse.json(timeEntry, { status: 201 })
  } catch (error) {
    console.error("Error starting timer:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// Stop a timer
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { id, description } = body

    const timeEntry = await prisma.timeEntry.findUnique({
      where: { id },
    })

    if (!timeEntry) {
      return NextResponse.json(
        { error: "Time entry not found" },
        { status: 404 }
      )
    }

    if (!timeEntry.isRunning) {
      return NextResponse.json(
        { error: "Timer is not running" },
        { status: 400 }
      )
    }

    const endTime = new Date()
    const duration = Math.round(
      (endTime.getTime() - timeEntry.startTime.getTime()) / 60000
    ) // Duration in minutes

    const updatedEntry = await prisma.timeEntry.update({
      where: { id },
      data: {
        endTime,
        duration,
        description: description || timeEntry.description,
        isRunning: false,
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

    // Update task actual hours
    if (timeEntry.taskId) {
      await prisma.task.update({
        where: { id: timeEntry.taskId },
        data: {
          actualHours: {
            increment: duration / 60,
          },
        },
      })
    }

    return NextResponse.json(updatedEntry)
  } catch (error) {
    console.error("Error stopping timer:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// Get current running timer
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const runningTimer = await prisma.timeEntry.findFirst({
      where: {
        userId: session.user.id,
        isRunning: true,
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

    return NextResponse.json(runningTimer)
  } catch (error) {
    console.error("Error fetching running timer:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
