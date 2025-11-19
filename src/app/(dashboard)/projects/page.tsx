'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Plus,
  Search,
  Grid3X3,
  List,
  Calendar,
  Users,
  Clock,
  MoreHorizontal,
} from 'lucide-react'
import { formatCurrency, formatDate, getHealthColor, getHealthLabel } from '@/lib/utils'

// Mock data for demonstration
const mockProjects = [
  {
    id: '1',
    name: 'Trendy Styles E-commerce',
    client: { name: 'Trendy Styles Pakistan' },
    status: 'ACTIVE',
    type: 'ECOMMERCE',
    progressPercentage: 58,
    healthScore: 76,
    startDate: '2025-12-01',
    endDate: '2026-02-15',
    budget: 1188000,
    color: '#3B82F6',
    teamMembers: [
      { user: { name: 'Ali', image: null } },
      { user: { name: 'Hassan', image: null } },
      { user: { name: 'Fatima', image: null } },
    ],
    _count: { tasks: 45 },
  },
  {
    id: '2',
    name: 'LawFirm Website',
    client: { name: 'Legal Associates' },
    status: 'ACTIVE',
    type: 'WEBSITE',
    progressPercentage: 85,
    healthScore: 88,
    startDate: '2025-11-15',
    endDate: '2026-01-25',
    budget: 450000,
    color: '#10B981',
    teamMembers: [
      { user: { name: 'Ali', image: null } },
      { user: { name: 'Hassan', image: null } },
    ],
    _count: { tasks: 28 },
  },
  {
    id: '3',
    name: 'StartupX Mobile MVP',
    client: { name: 'StartupX Inc' },
    status: 'PLANNING',
    type: 'MOBILE_APP',
    progressPercentage: 15,
    healthScore: 85,
    startDate: '2026-01-15',
    endDate: '2026-03-30',
    budget: 1500000,
    color: '#8B5CF6',
    teamMembers: [
      { user: { name: 'Hassan', image: null } },
    ],
    _count: { tasks: 12 },
  },
]

const statusColors: Record<string, string> = {
  PLANNING: 'bg-gray-100 text-gray-800',
  ACTIVE: 'bg-blue-100 text-blue-800',
  ON_HOLD: 'bg-yellow-100 text-yellow-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
}

export default function ProjectsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-muted-foreground">
            Manage and track all your projects
          </p>
        </div>
        <Button asChild>
          <Link href="/projects/new">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="PLANNING">Planning</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="ON_HOLD">On Hold</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Projects Grid */}
      {viewMode === 'grid' ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: project.color }}
                      />
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {project.client.name}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className={statusColors[project.status]}>
                      {project.status.replace('_', ' ')}
                    </Badge>
                    <span className={`text-sm font-medium ${getHealthColor(project.healthScore)}`}>
                      {project.healthScore}% {getHealthLabel(project.healthScore)}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progressPercentage}%</span>
                    </div>
                    <Progress value={project.progressPercentage} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-2" />
                      {formatDate(project.endDate)}
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Clock className="h-4 w-4 mr-2" />
                      {project._count.tasks} tasks
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex -space-x-2">
                      {project.teamMembers.slice(0, 3).map((member, i) => (
                        <div
                          key={i}
                          className="h-7 w-7 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium"
                        >
                          {member.user.name[0]}
                        </div>
                      ))}
                      {project.teamMembers.length > 3 && (
                        <div className="h-7 w-7 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs">
                          +{project.teamMembers.length - 3}
                        </div>
                      )}
                    </div>
                    <span className="text-sm font-medium">
                      {formatCurrency(project.budget)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <div className="divide-y">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: project.color }}
                  />
                  <div>
                    <p className="font-medium">{project.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {project.client.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <Badge className={statusColors[project.status]}>
                    {project.status.replace('_', ' ')}
                  </Badge>
                  <div className="w-32">
                    <Progress value={project.progressPercentage} className="h-2" />
                  </div>
                  <div className="flex -space-x-2">
                    {project.teamMembers.slice(0, 3).map((member, i) => (
                      <div
                        key={i}
                        className="h-7 w-7 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium"
                      >
                        {member.user.name[0]}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground w-24 text-right">
                    {formatDate(project.endDate)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Card>
      )}

      {filteredProjects.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No projects found</p>
          <Button asChild className="mt-4">
            <Link href="/projects/new">Create your first project</Link>
          </Button>
        </Card>
      )}
    </div>
  )
}
