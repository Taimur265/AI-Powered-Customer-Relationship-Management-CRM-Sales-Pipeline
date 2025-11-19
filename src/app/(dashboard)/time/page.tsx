'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Play,
  Pause,
  Clock,
  Calendar,
  BarChart3,
  Plus,
} from 'lucide-react'
import { formatDuration, formatDate, formatCurrency } from '@/lib/utils'

// Mock data
const mockTimeEntries = [
  {
    id: '1',
    project: { name: 'Trendy Styles', color: '#3B82F6' },
    task: { title: 'User Authentication' },
    startTime: '2026-01-06T10:30:00',
    duration: 150, // minutes
    description: 'Completed OAuth setup',
    isBillable: true,
  },
  {
    id: '2',
    project: { name: 'Trendy Styles', color: '#3B82F6' },
    task: { title: 'Shopping Cart' },
    startTime: '2026-01-06T13:00:00',
    duration: 120,
    description: 'Working on cart state management',
    isBillable: true,
  },
  {
    id: '3',
    project: { name: 'LawFirm Website', color: '#10B981' },
    task: { title: 'Final Testing' },
    startTime: '2026-01-06T15:30:00',
    duration: 90,
    description: 'Cross-browser testing',
    isBillable: true,
  },
]

const weeklyData = [
  { day: 'Mon', hours: 8.0, billable: 7.5 },
  { day: 'Tue', hours: 8.0, billable: 7.0 },
  { day: 'Wed', hours: 8.0, billable: 8.0 },
  { day: 'Thu', hours: 8.0, billable: 6.5 },
  { day: 'Fri', hours: 6.0, billable: 5.5 },
  { day: 'Sat', hours: 0, billable: 0 },
  { day: 'Sun', hours: 0, billable: 0 },
]

export default function TimeTrackingPage() {
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(0)
  const [selectedProject, setSelectedProject] = useState('')
  const [selectedTask, setSelectedTask] = useState('')

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const totalHours = weeklyData.reduce((sum, day) => sum + day.hours, 0)
  const billableHours = weeklyData.reduce((sum, day) => sum + day.billable, 0)
  const billablePercentage = Math.round((billableHours / totalHours) * 100) || 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Time Tracking</h1>
          <p className="text-muted-foreground">
            Track time spent on projects and tasks
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Manual Entry
        </Button>
      </div>

      {/* Timer Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {/* Timer Display */}
              <div className="text-center">
                <div className={`text-4xl font-mono font-bold ${isTimerRunning ? 'text-green-600' : ''}`}>
                  {formatTimer(timerSeconds)}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {isTimerRunning ? 'Timer Running' : 'Timer Stopped'}
                </p>
              </div>

              {/* Project/Task Selection */}
              <div className="flex items-center space-x-4">
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select Project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Trendy Styles E-commerce</SelectItem>
                    <SelectItem value="2">LawFirm Website</SelectItem>
                    <SelectItem value="3">StartupX Mobile MVP</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedTask} onValueChange={setSelectedTask}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select Task" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">User Authentication</SelectItem>
                    <SelectItem value="2">Shopping Cart</SelectItem>
                    <SelectItem value="3">Checkout Flow</SelectItem>
                  </SelectContent>
                </Select>

                <Input placeholder="What are you working on?" className="w-[300px]" />
              </div>
            </div>

            {/* Timer Controls */}
            <Button
              size="lg"
              className={isTimerRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}
              onClick={() => setIsTimerRunning(!isTimerRunning)}
            >
              {isTimerRunning ? (
                <>
                  <Pause className="h-5 w-5 mr-2" />
                  Stop
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 mr-2" />
                  Start
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6.0 hrs</div>
            <p className="text-xs text-muted-foreground">5.5 hrs billable</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours} hrs</div>
            <p className="text-xs text-muted-foreground">{billableHours} hrs billable</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billable %</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{billablePercentage}%</div>
            <p className="text-xs text-muted-foreground">Target: 80%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(85500)}</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="entries" className="space-y-4">
        <TabsList>
          <TabsTrigger value="entries">Time Entries</TabsTrigger>
          <TabsTrigger value="timesheet">Timesheet</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s Entries</CardTitle>
              <CardDescription>January 6, 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTimeEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: entry.project.color }}
                      />
                      <div>
                        <p className="font-medium">{entry.task.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {entry.project.name} - {entry.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium">{formatDuration(entry.duration)}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(entry.startTime).toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      {entry.isBillable && (
                        <Badge variant="success">Billable</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timesheet" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Timesheet</CardTitle>
              <CardDescription>January 6-12, 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Weekly Overview */}
                <div className="grid grid-cols-7 gap-2">
                  {weeklyData.map((day) => (
                    <div key={day.day} className="text-center">
                      <p className="text-sm font-medium">{day.day}</p>
                      <div className="mt-2 p-3 bg-muted rounded-lg">
                        <p className="text-lg font-bold">{day.hours}</p>
                        <p className="text-xs text-muted-foreground">hrs</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Hours</p>
                    <p className="text-xl font-bold">{totalHours} hrs</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Billable</p>
                    <p className="text-xl font-bold">{billableHours} hrs</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Billable %</p>
                    <p className="text-xl font-bold">{billablePercentage}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Target</p>
                    <p className="text-xl font-bold">40 hrs</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Time Reports</CardTitle>
              <CardDescription>Analyze your time data</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Generate detailed reports by project, client, or team member.
              </p>
              <Button className="mt-4">Generate Report</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
