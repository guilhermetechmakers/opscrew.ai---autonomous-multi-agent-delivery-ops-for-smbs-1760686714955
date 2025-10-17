import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Bot,
  FileText,
  Rocket,
  BarChart3,
  MessageSquare,
  Headphones,
  HandHeart,
  Zap,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    title: "AI Intake Agent",
    description: "Conversational lead qualification with structured data extraction and proposal generation.",
    icon: Bot,
    color: "text-primary",
    bgColor: "bg-primary/10",
    features: ["Natural language processing", "Lead scoring", "Proposal templates", "E-signature integration"],
  },
  {
    title: "Project Spin-Up Agent",
    description: "Automated repository creation, CI/CD setup, environment provisioning, and client portal branding.",
    icon: Rocket,
    color: "text-success",
    bgColor: "bg-success/10",
    features: ["VCS integration", "CI/CD pipelines", "Environment setup", "Secrets management"],
  },
  {
    title: "PM Agent",
    description: "Sprint planning, task management, capacity planning, and automated acceptance criteria generation.",
    icon: BarChart3,
    color: "text-warning",
    bgColor: "bg-warning/10",
    features: ["Sprint planning", "Task automation", "Velocity tracking", "Blocker detection"],
  },
  {
    title: "Comms Agent",
    description: "Meeting ingestion, transcript analysis, action item extraction, and stakeholder notifications.",
    icon: MessageSquare,
    color: "text-info",
    bgColor: "bg-info/10",
    features: ["Meeting summaries", "Action items", "PII redaction", "Stakeholder updates"],
  },
  {
    title: "Research & Copilot",
    description: "Spec drafting, user story generation, test plan creation, and stack-aware documentation.",
    icon: FileText,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    features: ["Spec generation", "User stories", "Test plans", "PR export"],
  },
  {
    title: "Launch Agent",
    description: "QA checklists, deployment orchestration, release notes, and rollback management.",
    icon: Zap,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    features: ["Deploy automation", "Health checks", "Release notes", "Rollback support"],
  },
  {
    title: "Handover Agent",
    description: "Document assembly, knowledge base management, renewal workflows, and client onboarding.",
    icon: HandHeart,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    features: ["Document templates", "KB management", "Renewal automation", "Client onboarding"],
  },
  {
    title: "Support Agent",
    description: "Ticket triage, SLA management, escalation rules, and AI-powered first response.",
    icon: Headphones,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    features: ["AI triage", "SLA tracking", "Escalation rules", "KB suggestions"],
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <Badge variant="outline" className="mb-4">
            AI Agents
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Autonomous Agents That
            <span className="gradient-text"> Work Together</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Our multi-agent system coordinates every aspect of your operations, 
            from initial client contact to project handover and ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="card-hover group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <CardHeader className="pb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center mb-4",
                    feature.bgColor
                  )}>
                    <Icon className={cn("h-6 w-6", feature.color)} />
                  </div>
                  <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2">
                    {feature.features.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Integration Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-8">
            Seamless Integrations
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {/* Placeholder for integration logos */}
            <div className="h-12 w-24 bg-muted rounded flex items-center justify-center">
              <span className="text-xs text-muted-foreground">GitHub</span>
            </div>
            <div className="h-12 w-24 bg-muted rounded flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Slack</span>
            </div>
            <div className="h-12 w-24 bg-muted rounded flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Zoom</span>
            </div>
            <div className="h-12 w-24 bg-muted rounded flex items-center justify-center">
              <span className="text-xs text-muted-foreground">Stripe</span>
            </div>
            <div className="h-12 w-24 bg-muted rounded flex items-center justify-center">
              <span className="text-xs text-muted-foreground">AWS</span>
            </div>
            <div className="h-12 w-24 bg-muted rounded flex items-center justify-center">
              <span className="text-xs text-muted-foreground">DocuSign</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}