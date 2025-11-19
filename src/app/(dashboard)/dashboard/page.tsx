'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  FolderKanban,
  CheckSquare,
  Clock,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Calendar,
  ArrowRight,
} from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s what&apos;s happening with your projects.
          </p>
        </div>
        <Button asChild>
          <Link href="/projects/new">New Project</Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Due Today</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              8 high priority
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hours This Week</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32.5</div>
            <p className="text-xs text-muted-foreground">
              78% billable
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue (MTD)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">PKR 1.2M</div>
            <p className="text-xs text-muted-foreground">
              +18% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Active Projects */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Your current project progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Project 1 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="font-medium">Trendy Styles E-commerce</span>
                </div>
                <Badge variant="info">In Development</Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Progress: 58%</span>
                <span>Due: Feb 15, 2026</span>
              </div>
              <Progress value={58} className="h-2" />
            </div>

            {/* Project 2 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="font-medium">LawFirm Website</span>
                </div>
                <Badge variant="warning">Testing</Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Progress: 85%</span>
                <span>Due: Jan 25, 2026</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>

            {/* Project 3 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-purple-500" />
                  <span className="font-medium">StartupX Mobile MVP</span>
                </div>
                <Badge>Planning</Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Progress: 15%</span>
                <span>Due: Mar 30, 2026</span>
              </div>
              <Progress value={15} className="h-2" />
            </div>

            <Button variant="outline" className="w-full" asChild>
              <Link href="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="mr-2 h-5 w-5 text-primary" />
              AI Insights
            </CardTitle>
            <CardDescription>Smart recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-yellow-800">Resource Alert</p>
                <p className="text-yellow-700">
                  Hassan is over-allocated by 16 hours this week.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-800">Upcoming Milestone</p>
                <p className="text-blue-700">
                  LawFirm Website launch in 5 days.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <DollarSign className="h-5 w-5 text-green-600 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-green-800">Invoice Due</p>
                <p className="text-green-700">
                  PKR 297,000 pending from Trendy Styles.
                </p>
              </div>
            </div>

            <Button variant="outline" className="w-full" asChild>
              <Link href="/ai-assistant">
                View All Insights
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Upcoming */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates across all projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <CheckSquare className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">User Auth completed</p>
                  <p className="text-xs text-muted-foreground">Trendy Styles - 2 hours ago</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                  <FolderKanban className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Design approved by client</p>
                  <p className="text-xs text-muted-foreground">LawFirm Website - 5 hours ago</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">4.5 hours logged</p>
                  <p className="text-xs text-muted-foreground">Ali - Today</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Invoice paid</p>
                  <p className="text-xs text-muted-foreground">Clinic SEO - Yesterday</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Tasks due in the next 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                <div>
                  <p className="text-sm font-medium">Shopping Cart</p>
                  <p className="text-xs text-muted-foreground">Trendy Styles</p>
                </div>
                <Badge variant="destructive">Due Today</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-100">
                <div>
                  <p className="text-sm font-medium">Checkout Flow</p>
                  <p className="text-xs text-muted-foreground">Trendy Styles</p>
                </div>
                <Badge variant="warning">Tomorrow</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="text-sm font-medium">Final Testing</p>
                  <p className="text-xs text-muted-foreground">LawFirm Website</p>
                </div>
                <Badge variant="secondary">Jan 20</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="text-sm font-medium">Admin Panel</p>
                  <p className="text-xs text-muted-foreground">Trendy Styles</p>
                </div>
                <Badge variant="secondary">Jan 22</Badge>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-4" asChild>
              <Link href="/tasks">
                View All Tasks
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
