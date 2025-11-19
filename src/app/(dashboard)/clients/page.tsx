'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Plus, Search, Building2, Mail, Phone, FolderKanban } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

const mockClients = [
  {
    id: '1',
    name: 'Trendy Styles Pakistan',
    company: 'Trendy Styles Pvt Ltd',
    email: 'sarah@trendystyles.pk',
    phone: '+92-321-1234567',
    industry: 'E-commerce / Fashion',
    projects: 2,
    totalRevenue: 1500000,
    activeProjects: 1,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Legal Associates',
    company: 'Legal Associates LLP',
    email: 'contact@legalassociates.pk',
    phone: '+92-321-2345678',
    industry: 'Legal Services',
    projects: 1,
    totalRevenue: 450000,
    activeProjects: 1,
    status: 'Active',
  },
  {
    id: '3',
    name: 'StartupX Inc',
    company: 'StartupX Technologies',
    email: 'founder@startupx.com',
    phone: '+92-321-3456789',
    industry: 'Technology',
    projects: 1,
    totalRevenue: 1500000,
    activeProjects: 1,
    status: 'Active',
  },
  {
    id: '4',
    name: 'HealthCare Plus',
    company: 'HealthCare Plus Hospital',
    email: 'admin@healthcareplus.pk',
    phone: '+92-321-4567890',
    industry: 'Healthcare',
    projects: 3,
    totalRevenue: 850000,
    activeProjects: 1,
    status: 'Active',
  },
]

export default function ClientsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Clients</h1>
          <p className="text-muted-foreground">
            Manage client relationships and projects
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search clients..." className="pl-10" />
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Clients</div>
            <div className="text-2xl font-bold">{mockClients.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Active Projects</div>
            <div className="text-2xl font-bold">{mockClients.reduce((sum, c) => sum + c.activeProjects, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Revenue</div>
            <div className="text-2xl font-bold">{formatCurrency(mockClients.reduce((sum, c) => sum + c.totalRevenue, 0))}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Avg per Client</div>
            <div className="text-2xl font-bold">{formatCurrency(mockClients.reduce((sum, c) => sum + c.totalRevenue, 0) / mockClients.length)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Client List */}
      <div className="grid gap-4 md:grid-cols-2">
        {mockClients.map((client) => (
          <Card key={client.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{client.name}</h3>
                    <p className="text-sm text-muted-foreground">{client.company}</p>
                  </div>
                </div>
                <Badge variant="success">{client.status}</Badge>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 mr-2" />
                  {client.email}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 mr-2" />
                  {client.phone}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4 mr-2" />
                  {client.industry}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t flex items-center justify-between">
                <div className="flex items-center text-sm">
                  <FolderKanban className="h-4 w-4 mr-1 text-muted-foreground" />
                  {client.projects} projects
                </div>
                <div className="font-semibold">
                  {formatCurrency(client.totalRevenue)}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
