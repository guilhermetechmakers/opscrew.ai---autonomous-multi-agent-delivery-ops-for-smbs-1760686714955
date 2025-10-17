import { MetricCard } from "@/components/ui/metric-card";
import { ActivityFeed } from "@/components/ui/activity-feed";
import { ProjectCard } from "@/components/ui/project-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FolderOpen,
  Users,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
} from "lucide-react";

// Mock data
const metrics = [
  {
    title: "Active Projects",
    value: 12,
    change: { value: 8, type: "increase" as const },
    icon: FolderOpen,
    description: "3 new this week",
  },
  {
    title: "Team Members",
    value: 8,
    change: { value: 2, type: "increase" as const },
    icon: Users,
    description: "2 new hires",
  },
  {
    title: "Avg. Response Time",
    value: "2.4h",
    change: { value: 15, type: "decrease" as const },
    icon: Clock,
    description: "15% faster than last month",
  },
  {
    title: "Revenue Growth",
    value: "24%",
    change: { value: 24, type: "increase" as const },
    icon: TrendingUp,
    description: "vs last quarter",
  },
];

const activities = [
  {
    id: "1",
    type: "project" as const,
    title: "New project created",
    description: "E-commerce platform for TechCorp",
    user: {
      name: "Sarah Johnson",
      initials: "SJ",
    },
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: "success" as const,
  },
  {
    id: "2",
    type: "task" as const,
    title: "Task completed",
    description: "User authentication module",
    user: {
      name: "Mike Chen",
      initials: "MC",
    },
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    status: "success" as const,
  },
  {
    id: "3",
    type: "deployment" as const,
    title: "Deployment successful",
    description: "Production release v2.1.0",
    user: {
      name: "Alex Rodriguez",
      initials: "AR",
    },
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    status: "success" as const,
  },
  {
    id: "4",
    type: "meeting" as const,
    title: "Meeting scheduled",
    description: "Client review for Project Alpha",
    user: {
      name: "Emma Wilson",
      initials: "EW",
    },
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    status: "info" as const,
  },
];

const projects = [
  {
    id: "1",
    name: "E-commerce Platform",
    description: "Modern e-commerce solution with React and Node.js",
    status: "active" as const,
    progress: 75,
    team: { name: "Frontend Team", size: 4 },
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    priority: "high" as const,
  },
  {
    id: "2",
    name: "Mobile App",
    description: "Cross-platform mobile application for iOS and Android",
    status: "planning" as const,
    progress: 25,
    team: { name: "Mobile Team", size: 3 },
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    priority: "medium" as const,
  },
  {
    id: "3",
    name: "API Integration",
    description: "Third-party API integration and data synchronization",
    status: "active" as const,
    progress: 90,
    team: { name: "Backend Team", size: 2 },
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    priority: "urgent" as const,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your projects.
          </p>
        </div>
        <Button className="btn-animate">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            {...metric}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Projects */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-foreground">Recent Projects</h2>
            <Button variant="outline" className="btn-animate">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                {...project}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              />
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="space-y-6">
          <ActivityFeed
            activities={activities}
            className="animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          />
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="animate-fade-in-up" style={{ animationDelay: "600ms" }}>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FolderOpen className="h-6 w-6" />
              <span>New Project</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Invite Team</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Clock className="h-6 w-6" />
              <span>Schedule Meeting</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>View Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}