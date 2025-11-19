'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Plus, Mail, Phone, Calendar, Clock } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const teamMembers = [
  {
    id: '1',
    name: 'Ali Ahmed',
    email: 'ali@techcraft.pk',
    phone: '+92-321-1234567',
    role: 'Senior Developer',
    skills: ['React', 'Node.js', 'PostgreSQL'],
    hourlyRate: 2500,
    capacity: 160,
    allocated: 142,
    projects: ['Trendy Styles E-commerce', 'LawFirm Website'],
  },
  {
    id: '2',
    name: 'Hassan Raza',
    email: 'hassan@techcraft.pk',
    phone: '+92-321-2345678',
    role: 'Developer',
    skills: ['React', 'Python', 'AWS'],
    hourlyRate: 2500,
    capacity: 160,
    allocated: 156,
    projects: ['Trendy Styles E-commerce', 'LawFirm Website'],
  },
  {
    id: '3',
    name: 'Fatima Khan',
    email: 'fatima@techcraft.pk',
    phone: '+92-321-3456789',
    role: 'UI/UX Designer',
    skills: ['Figma', 'Adobe XD', 'Illustration'],
    hourlyRate: 2000,
    capacity: 80,
    allocated: 45,
    projects: ['Trendy Styles E-commerce'],
  },
  {
    id: '4',
    name: 'Muhammad Taimur',
    email: 'taimur@techcraft.pk',
    phone: '+92-321-4567890',
    role: 'Project Manager',
    skills: ['Project Management', 'Agile', 'Client Relations'],
    hourlyRate: 2000,
    capacity: 160,
    allocated: 120,
    projects: ['All Projects'],
  },
]

export default function TeamPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Team</h1>
          <p className="text-muted-foreground">
            Manage team members and resource allocation
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Member
        </Button>
      </div>

      {/* Team Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Team Size</div>
            <div className="text-2xl font-bold">4</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Capacity</div>
            <div className="text-2xl font-bold">560 hrs/mo</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Allocated</div>
            <div className="text-2xl font-bold">463 hrs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Utilization</div>
            <div className="text-2xl font-bold">83%</div>
          </CardContent>
        </Card>
      </div>

      {/* Team Members */}
      <div className="grid gap-6 md:grid-cols-2">
        {teamMembers.map((member) => {
          const utilization = Math.round((member.allocated / member.capacity) * 100)
          const isOverallocated = utilization > 90

          return (
            <Card key={member.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  {isOverallocated && (
                    <Badge variant="destructive">Overallocated</Badge>
                  )}
                </div>

                <div className="mt-4 space-y-3">
                  {/* Contact */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Mail className="h-3 w-3 mr-1" />
                      {member.email}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  {/* Utilization */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Utilization</span>
                      <span className={isOverallocated ? 'text-red-600 font-medium' : ''}>
                        {member.allocated}/{member.capacity} hrs ({utilization}%)
                      </span>
                    </div>
                    <Progress
                      value={utilization > 100 ? 100 : utilization}
                      className={`h-2 ${isOverallocated ? '[&>div]:bg-red-500' : ''}`}
                    />
                  </div>

                  {/* Rate & Projects */}
                  <div className="flex justify-between text-sm pt-2 border-t">
                    <span className="text-muted-foreground">
                      {formatCurrency(member.hourlyRate)}/hr
                    </span>
                    <span className="text-muted-foreground">
                      {member.projects.length} projects
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
