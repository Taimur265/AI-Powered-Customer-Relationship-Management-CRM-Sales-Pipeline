'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Plus,
  Search,
  Filter,
  Clock,
  MessageSquare,
  Paperclip,
  MoreHorizontal,
  Calendar,
  User,
} from 'lucide-react'
import { formatDate, getPriorityColor } from '@/lib/utils'

// Mock data for Kanban board
const mockTasks = {
  TODO: [
    {
      id: '1',
      title: 'Shopping Cart Functionality',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Hassan' },
      priority: 'HIGH',
      dueDate: '2026-01-10',
      estimatedHours: 16,
      _count: { comments: 2, subtasks: 10 },
    },
    {
      id: '2',
      title: 'Admin Panel - Orders',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Ali' },
      priority: 'MEDIUM',
      dueDate: '2026-01-14',
      estimatedHours: 12,
      _count: { comments: 0, subtasks: 5 },
    },
    {
      id: '3',
      title: 'Admin Panel - Products',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Hassan' },
      priority: 'MEDIUM',
      dueDate: '2026-01-12',
      estimatedHours: 16,
      _count: { comments: 1, subtasks: 8 },
    },
  ],
  IN_PROGRESS: [
    {
      id: '4',
      title: 'User Authentication',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Ali' },
      priority: 'HIGH',
      dueDate: '2026-01-08',
      estimatedHours: 12,
      actualHours: 8,
      _count: { comments: 3, subtasks: 6 },
    },
    {
      id: '5',
      title: 'Database Migration',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Hassan' },
      priority: 'MEDIUM',
      dueDate: '2026-01-07',
      estimatedHours: 8,
      actualHours: 4,
      _count: { comments: 0, subtasks: 3 },
    },
  ],
  REVIEW: [
    {
      id: '6',
      title: 'Checkout Flow',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Hassan' },
      priority: 'HIGH',
      dueDate: '2026-01-06',
      estimatedHours: 20,
      actualHours: 20,
      _count: { comments: 5, subtasks: 12 },
    },
    {
      id: '7',
      title: 'Product Listing Page',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Ali' },
      priority: 'MEDIUM',
      dueDate: '2026-01-05',
      estimatedHours: 16,
      actualHours: 16,
      _count: { comments: 2, subtasks: 8 },
    },
  ],
  DONE: [
    {
      id: '8',
      title: 'Homepage Development',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Ali' },
      priority: 'MEDIUM',
      dueDate: '2026-01-03',
      estimatedHours: 12,
      actualHours: 12,
      _count: { comments: 1, subtasks: 5 },
    },
    {
      id: '9',
      title: 'Product Detail Page',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Ali' },
      priority: 'MEDIUM',
      dueDate: '2026-01-04',
      estimatedHours: 12,
      actualHours: 11,
      _count: { comments: 0, subtasks: 6 },
    },
    {
      id: '10',
      title: 'Frontend Setup',
      project: { name: 'Trendy Styles', color: '#3B82F6' },
      assignee: { name: 'Ali' },
      priority: 'LOW',
      dueDate: '2025-12-28',
      estimatedHours: 8,
      actualHours: 8,
      _count: { comments: 0, subtasks: 3 },
    },
  ],
}

const columns = [
  { id: 'TODO', title: 'To Do', color: 'bg-gray-500' },
  { id: 'IN_PROGRESS', title: 'In Progress', color: 'bg-blue-500' },
  { id: 'REVIEW', title: 'Review', color: 'bg-yellow-500' },
  { id: 'DONE', title: 'Done', color: 'bg-green-500' },
]

export default function TasksPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tasks</h1>
          <p className="text-muted-foreground">
            Manage tasks across all projects
          </p>
        </div>
        <Dialog open={isNewTaskOpen} onOpenChange={setIsNewTaskOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Task Title</Label>
                <Input id="title" placeholder="Enter task title" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Trendy Styles E-commerce</SelectItem>
                      <SelectItem value="2">LawFirm Website</SelectItem>
                      <SelectItem value="3">StartupX Mobile MVP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="assignee">Assignee</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select assignee" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ali">Ali</SelectItem>
                      <SelectItem value="hassan">Hassan</SelectItem>
                      <SelectItem value="fatima">Fatima</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LOW">Low</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="URGENT">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input id="dueDate" type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Task description..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="estimatedHours">Estimated Hours</Label>
                <Input id="estimatedHours" type="number" placeholder="0" />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsNewTaskOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsNewTaskOpen(false)}>
                  Create Task
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Projects" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            <SelectItem value="1">Trendy Styles</SelectItem>
            <SelectItem value="2">LawFirm Website</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Assignee" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Assignees</SelectItem>
            <SelectItem value="ali">Ali</SelectItem>
            <SelectItem value="hassan">Hassan</SelectItem>
            <SelectItem value="fatima">Fatima</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-4 gap-4">
        {columns.map((column) => (
          <div key={column.id} className="space-y-4">
            {/* Column Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`h-3 w-3 rounded-full ${column.color}`} />
                <h3 className="font-semibold">{column.title}</h3>
                <Badge variant="secondary" className="ml-1">
                  {mockTasks[column.id as keyof typeof mockTasks].length}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Tasks */}
            <div className="space-y-3 min-h-[500px]">
              {mockTasks[column.id as keyof typeof mockTasks].map((task) => (
                <Card
                  key={task.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4 space-y-3">
                    {/* Project Tag */}
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: task.project.color }}
                      />
                      <span className="text-xs text-muted-foreground">
                        {task.project.name}
                      </span>
                    </div>

                    {/* Task Title */}
                    <p className="font-medium text-sm">{task.title}</p>

                    {/* Priority & Due Date */}
                    <div className="flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={getPriorityColor(task.priority)}
                      >
                        {task.priority}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {formatDate(task.dueDate)}
                      </div>
                    </div>

                    {/* Progress (for in-progress tasks) */}
                    {task.actualHours !== undefined && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {task.actualHours}/{task.estimatedHours} hrs
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {task._count.subtasks > 0 && (
                          <span>{task._count.subtasks} subtasks</span>
                        )}
                        {task._count.comments > 0 && (
                          <span className="flex items-center">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            {task._count.comments}
                          </span>
                        )}
                      </div>
                      <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium">
                        {task.assignee.name[0]}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
