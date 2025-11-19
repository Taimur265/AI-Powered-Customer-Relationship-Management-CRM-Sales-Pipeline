'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Clock,
  Download,
  Calendar,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">
            Business intelligence and performance insights
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select defaultValue="month">
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(4200000)}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              +18% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23%</div>
            <p className="text-xs text-muted-foreground">
              Target: 25%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billable Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,120</div>
            <p className="text-xs text-muted-foreground">
              78% billable rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Utilization</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">83%</div>
            <p className="text-xs text-muted-foreground">
              Optimal range (75-85%)
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Reports Tabs */}
      <Tabs defaultValue="profitability" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profitability">Profitability</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="team">Team Performance</TabsTrigger>
          <TabsTrigger value="clients">Clients</TabsTrigger>
        </TabsList>

        <TabsContent value="profitability" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* By Project */}
            <Card>
              <CardHeader>
                <CardTitle>Profitability by Project</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">ManuCo Consulting</p>
                      <p className="text-sm text-muted-foreground">{formatCurrency(750000)}</p>
                    </div>
                    <Badge variant="success">35%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Clinic Website</p>
                      <p className="text-sm text-muted-foreground">{formatCurrency(450000)}</p>
                    </div>
                    <Badge variant="success">31%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">RetailCo Mobile</p>
                      <p className="text-sm text-muted-foreground">{formatCurrency(1200000)}</p>
                    </div>
                    <Badge variant="secondary">18%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">DataSystems ERP</p>
                      <p className="text-sm text-muted-foreground">{formatCurrency(1800000)}</p>
                    </div>
                    <Badge variant="secondary">14%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* By Type */}
            <Card>
              <CardHeader>
                <CardTitle>Profitability by Project Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Consulting</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: '35%' }} />
                      </div>
                      <span className="font-medium">35%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Websites</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: '28%' }} />
                      </div>
                      <span className="font-medium">28%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Mobile Apps</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: '16%' }} />
                      </div>
                      <span className="font-medium">16%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Enterprise</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500" style={{ width: '14%' }} />
                      </div>
                      <span className="font-medium">14%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Budget Variance */}
          <Card>
            <CardHeader>
              <CardTitle>Budget Variance Analysis</CardTitle>
              <CardDescription>Projects vs estimated budget</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium">Under Budget (3 projects)</p>
                    <p className="text-sm text-muted-foreground">Total savings: {formatCurrency(245000)}</p>
                  </div>
                  <Badge variant="success">Good</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium">On Budget (1 project)</p>
                    <p className="text-sm text-muted-foreground">Within 5% variance</p>
                  </div>
                  <Badge variant="secondary">OK</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-medium">Over Budget (1 project)</p>
                    <p className="text-sm text-muted-foreground">Overrun: {formatCurrency(125000)}</p>
                  </div>
                  <Badge variant="destructive">Review</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { name: 'Trendy Styles E-commerce', health: 76, progress: 58, status: 'On Track' },
                  { name: 'LawFirm Website', health: 88, progress: 85, status: 'Ahead' },
                  { name: 'StartupX Mobile MVP', health: 85, progress: 15, status: 'Planning' },
                  { name: 'Clinic SEO Campaign', health: 92, progress: 45, status: 'On Track' },
                ].map((project) => (
                  <div key={project.name} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{project.name}</p>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span>Health: {project.health}%</span>
                        <span>Progress: {project.progress}%</span>
                      </div>
                    </div>
                    <Badge variant={project.status === 'Ahead' ? 'success' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team Performance</CardTitle>
              <CardDescription>January 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { name: 'Ali Ahmed', role: 'Senior Developer', utilization: 89, tasks: 24, accuracy: 88 },
                  { name: 'Hassan Raza', role: 'Developer', utilization: 98, tasks: 22, accuracy: 75 },
                  { name: 'Fatima Khan', role: 'Designer', utilization: 56, tasks: 15, accuracy: 95 },
                  { name: 'Muhammad Taimur', role: 'Project Manager', utilization: 75, tasks: 18, accuracy: 92 },
                ].map((member) => (
                  <div key={member.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                      <div className="text-right text-sm">
                        <p>{member.tasks} tasks completed</p>
                        <p className="text-muted-foreground">{member.accuracy}% accuracy</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${member.utilization > 90 ? 'bg-red-500' : 'bg-blue-500'}`}
                          style={{ width: `${member.utilization}%` }}
                        />
                      </div>
                      <span className={`text-sm font-medium ${member.utilization > 90 ? 'text-red-600' : ''}`}>
                        {member.utilization}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clients" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Client Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Trendy Styles Pakistan', projects: 2, revenue: 1500000, satisfaction: 'High' },
                  { name: 'Legal Associates', projects: 1, revenue: 450000, satisfaction: 'High' },
                  { name: 'StartupX Inc', projects: 1, revenue: 1500000, satisfaction: 'Medium' },
                  { name: 'HealthCare Plus', projects: 3, revenue: 850000, satisfaction: 'High' },
                ].map((client) => (
                  <div key={client.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.projects} projects</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(client.revenue)}</p>
                      <Badge variant={client.satisfaction === 'High' ? 'success' : 'secondary'}>
                        {client.satisfaction}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
