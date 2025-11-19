'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Zap,
  FileText,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Clock,
  Calendar,
  Users,
  BarChart3,
  Send,
  Sparkles,
} from 'lucide-react'

export default function AIAssistantPage() {
  const [selectedProject, setSelectedProject] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center">
            <Sparkles className="h-8 w-8 mr-3 text-primary" />
            AI Assistant
          </h1>
          <p className="text-muted-foreground">
            Intelligent project insights, predictions, and automated reports
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold">Generate Report</h3>
                <p className="text-sm text-muted-foreground">
                  Create status reports instantly
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Predict Risks</h3>
                <p className="text-sm text-muted-foreground">
                  Identify potential issues
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold">Optimize Resources</h3>
                <p className="text-sm text-muted-foreground">
                  Balance team workload
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Lightbulb className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold">Get Suggestions</h3>
                <p className="text-sm text-muted-foreground">
                  Improve project health
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* AI Insights Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>
              Real-time analysis and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="insights" className="space-y-4">
              <TabsList>
                <TabsTrigger value="insights">Insights</TabsTrigger>
                <TabsTrigger value="predictions">Predictions</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>

              <TabsContent value="insights" className="space-y-4">
                {/* Risk Alert */}
                <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-yellow-800">Resource Bottleneck Detected</h4>
                      <Badge variant="warning">Medium Risk</Badge>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">
                      Hassan is over-allocated by 16 hours this week. This could delay the Shopping Cart
                      and Admin Panel tasks.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm">Apply Fix</Button>
                    </div>
                  </div>
                </div>

                {/* Deadline Alert */}
                <div className="flex items-start space-x-4 p-4 bg-red-50 rounded-lg border border-red-200">
                  <Clock className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-red-800">Milestone at Risk</h4>
                      <Badge variant="destructive">High Risk</Badge>
                    </div>
                    <p className="text-sm text-red-700 mt-1">
                      Development Complete milestone (Jan 30) may be delayed by 3 days based on current
                      velocity and remaining tasks.
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline">View Analysis</Button>
                      <Button size="sm">Adjust Plan</Button>
                    </div>
                  </div>
                </div>

                {/* Positive Insight */}
                <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg border border-green-200">
                  <TrendingUp className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-green-800">Under Budget</h4>
                      <Badge variant="success">Positive</Badge>
                    </div>
                    <p className="text-sm text-green-700 mt-1">
                      Current burn rate is 8% below estimate. Projected savings of PKR 95,000 if
                      maintained through project completion.
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="predictions" className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-4">Completion Probability</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span>On-time delivery</span>
                        <span className="font-bold text-green-600">78%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>1-3 days late</span>
                        <span className="font-medium text-yellow-600">15%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>4+ days late</span>
                        <span className="font-medium text-red-600">7%</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Based on current velocity, team capacity, and historical data from similar projects.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-4">Budget Forecast</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span>Current Spend</span>
                        <span>PKR 603,750</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Projected Total</span>
                        <span className="font-bold">PKR 1,023,750</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Budget</span>
                        <span>PKR 1,188,000</span>
                      </div>
                      <div className="flex items-center justify-between text-green-600">
                        <span>Projected Savings</span>
                        <span className="font-bold">PKR 164,250</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="recommendations" className="space-y-4">
                <div className="space-y-3">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="p-1.5 bg-blue-100 rounded">
                        <Lightbulb className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Parallelize Admin Panel Development</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Products and Orders modules can be developed simultaneously by different
                          team members to save 3 days.
                        </p>
                        <Button size="sm" className="mt-2">Apply</Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="p-1.5 bg-purple-100 rounded">
                        <Users className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Reassign Cart Task to Ali</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Ali has 18 hours available and experience with similar cart implementations.
                          This would reduce Hassan&apos;s overload.
                        </p>
                        <Button size="sm" className="mt-2">Apply</Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="p-1.5 bg-green-100 rounded">
                        <Calendar className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Start Testing Phase Early</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Begin writing test cases in parallel with development to catch issues
                          earlier and reduce testing phase by 2 days.
                        </p>
                        <Button size="sm" className="mt-2">Apply</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Report Generator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Status Report Generator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Project</Label>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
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
              <Label>Report Type</Label>
              <Select defaultValue="weekly">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily Update</SelectItem>
                  <SelectItem value="weekly">Weekly Summary</SelectItem>
                  <SelectItem value="milestone">Milestone Report</SelectItem>
                  <SelectItem value="executive">Executive Summary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Audience</Label>
              <Select defaultValue="client">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="client">Client</SelectItem>
                  <SelectItem value="team">Internal Team</SelectItem>
                  <SelectItem value="executive">Executive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Additional Notes</Label>
              <Textarea placeholder="Any specific items to highlight..." />
            </div>

            <Button className="w-full" disabled={!selectedProject || isGenerating}>
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Generate Report
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              AI will analyze project data and generate a professional report
            </p>
          </CardContent>
        </Card>
      </div>

      {/* AI Chat */}
      <Card>
        <CardHeader>
          <CardTitle>Ask AI Assistant</CardTitle>
          <CardDescription>
            Ask questions about your projects, get estimates, or request analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <Textarea
              placeholder="e.g., 'What's the likelihood we'll finish the Trendy Styles project on time?' or 'How many hours have we spent on development tasks this month?'"
              className="flex-1"
            />
            <Button className="self-end">
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              Project health summary
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              Team utilization
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              Budget forecast
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-muted">
              Risk analysis
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
