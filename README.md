# ProjectFlow - AI-Powered Project Management Platform

A comprehensive project management platform that helps freelancers, agencies, and small teams plan projects, track progress, collaborate with clients, and deliver work on time. AI assists with project planning, task estimation, resource allocation, risk prediction, and automated status updates.

## Features

### 1. Smart Project Creation & Planning
- AI-generated project plans with task breakdowns and timelines
- Project templates for common project types
- Realistic timeline assessment and feasibility analysis
- Automatic resource allocation and budget estimation

### 2. Task Management & Kanban Board
- Visual Kanban boards with drag-and-drop
- Task dependencies and subtasks
- Priority-based organization
- Time tracking per task
- Comments and file attachments

### 3. Time Tracking & Resource Management
- Real-time timer and manual entry
- Weekly timesheets
- Team capacity planning
- Resource allocation optimization
- Billable vs non-billable tracking

### 4. Client Collaboration Portal
- Project visibility for clients
- Deliverable review and approval workflows
- File sharing and commenting
- Invoice viewing and payment

### 5. AI Project Assistant
- Predictive risk analysis
- Automated status report generation
- Resource optimization recommendations
- Sprint retrospectives
- Health score monitoring

### 6. Reporting & Analytics
- Profitability analysis by project/client
- Team performance metrics
- Budget variance tracking
- Custom report builder

### 7. Pakistan-Specific Features
- PKR currency support
- Pakistani holidays calendar
- WhatsApp integration support
- Local payment methods (JazzCash, EasyPaisa)

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **AI**: OpenAI GPT-4 API
- **State Management**: Zustand, React Query

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Taimur265/AI-Powered-Customer-Relationship-Management-CRM-Sales-Pipeline.git
cd AI-Powered-Customer-Relationship-Management-CRM-Sales-Pipeline
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/project_management"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
OPENAI_API_KEY="your-openai-api-key"
```

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Main application pages
│   │   ├── dashboard/     # Dashboard
│   │   ├── projects/      # Project management
│   │   ├── tasks/         # Task/Kanban boards
│   │   ├── time/          # Time tracking
│   │   ├── team/          # Team management
│   │   ├── clients/       # Client management
│   │   ├── reports/       # Analytics & reports
│   │   └── ai-assistant/  # AI features
│   └── api/               # API routes
│       ├── auth/          # Authentication
│       ├── projects/      # Project CRUD
│       ├── tasks/         # Task CRUD
│       ├── time/          # Time tracking
│       └── ai/            # AI endpoints
├── components/            # React components
│   ├── ui/               # Base UI components
│   └── layout/           # Layout components
├── lib/                  # Utility functions
│   ├── prisma.ts         # Database client
│   ├── auth.ts           # Auth configuration
│   └── utils.ts          # Helper functions
└── types/                # TypeScript types
```

## Database Schema

Key models include:
- **User** - Team members and authentication
- **Client** - Client information and portal access
- **Project** - Project details, timeline, budget
- **Task** - Tasks with assignments and tracking
- **TimeEntry** - Time logging and billing
- **Milestone** - Project milestones
- **Invoice** - Billing and payments
- **Risk** - Risk tracking
- **Automation** - Workflow automations

## API Endpoints

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - List tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Time Tracking
- `GET /api/time` - Get time entries
- `POST /api/time` - Log time
- `POST /api/time/timer` - Start timer
- `PUT /api/time/timer` - Stop timer
- `GET /api/time/timer` - Get running timer

### AI
- `POST /api/ai/generate-plan` - Generate project plan
- `POST /api/ai/generate-status` - Generate status report

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_URL` | Application URL |
| `NEXTAUTH_SECRET` | Secret for session encryption |
| `OPENAI_API_KEY` | OpenAI API key for AI features |
| `SMTP_*` | Email configuration |
| `SLACK_*` | Slack integration (optional) |
| `WHATSAPP_*` | WhatsApp integration (optional) |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@projectflow.pk or join our Slack channel.
