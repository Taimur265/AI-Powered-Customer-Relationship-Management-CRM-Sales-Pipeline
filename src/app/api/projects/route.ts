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
    const status = searchParams.get("status")
    const clientId = searchParams.get("clientId")

    const where: any = {
      OR: [
        { ownerId: session.user.id },
        { teamMembers: { some: { userId: session.user.id } } },
      ],
    }

    if (status) {
      where.status = status
    }

    if (clientId) {
      where.clientId = clientId
    }

    const projects = await prisma.project.findMany({
      where,
      include: {
        client: true,
        owner: {
          select: { id: true, name: true, email: true, image: true },
        },
        teamMembers: {
          include: {
            user: {
              select: { id: true, name: true, email: true, image: true },
            },
          },
        },
        _count: {
          select: { tasks: true, milestones: true },
        },
      },
      orderBy: { updatedAt: "desc" },
    })

    return NextResponse.json(projects)
  } catch (error) {
    console.error("Error fetching projects:", error)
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
      name,
      description,
      clientId,
      type,
      methodology,
      startDate,
      endDate,
      budget,
      billingType,
      workDays,
      dailyHours,
      bufferPercentage,
      color,
      teamMembers,
    } = body

    // Create project
    const project = await prisma.project.create({
      data: {
        name,
        description,
        clientId,
        ownerId: session.user.id,
        type: type || "CUSTOM",
        methodology: methodology || "AGILE",
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        budget,
        billingType: billingType || "FIXED",
        workDays: workDays || ["MON", "TUE", "WED", "THU", "FRI", "SAT"],
        dailyHours: dailyHours || 8,
        bufferPercentage: bufferPercentage || 10,
        color: color || "#3B82F6",
        teamMembers: teamMembers?.length
          ? {
              create: teamMembers.map((tm: any) => ({
                userId: tm.userId,
                role: tm.role || "Member",
                allocation: tm.allocation || 100,
              })),
            }
          : undefined,
      },
      include: {
        client: true,
        owner: {
          select: { id: true, name: true, email: true, image: true },
        },
        teamMembers: {
          include: {
            user: {
              select: { id: true, name: true, email: true, image: true },
            },
          },
        },
      },
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        userId: session.user.id,
        projectId: project.id,
        entityType: "Project",
        entityId: project.id,
        action: "created",
        details: { name: project.name },
      },
    })

    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    console.error("Error creating project:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
