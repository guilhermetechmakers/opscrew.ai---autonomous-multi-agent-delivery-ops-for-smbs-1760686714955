import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Bot,
  Zap,
  Shield,
  Users,
  CheckCircle,
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-info/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <Badge variant="outline" className="inline-flex items-center space-x-2 px-4 py-2 text-sm">
            <Zap className="h-4 w-4" />
            <span>Autonomous Multi-Agent Operations Platform</span>
          </Badge>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            <span className="gradient-text">OpsCrew.ai</span>
            <br />
            <span className="text-foreground">Automates Your</span>
            <br />
            <span className="text-foreground">SMB Operations</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From intake to handover, our AI agents orchestrate every aspect of your technical service delivery. 
            No more manual project management, proposal writing, or client coordination.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>AI-Powered Intake</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Automated Proposals</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Project Spin-Up</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Client Portals</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="btn-animate px-8 py-6 text-lg">
              Start Free Intake
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="btn-animate px-8 py-6 text-lg">
              Request Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="pt-12 space-y-4">
            <p className="text-sm text-muted-foreground">
              Trusted by 500+ SMBs worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {/* Placeholder for customer logos */}
              <div className="h-8 w-24 bg-muted rounded" />
              <div className="h-8 w-24 bg-muted rounded" />
              <div className="h-8 w-24 bg-muted rounded" />
              <div className="h-8 w-24 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce delay-1000">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
          <Bot className="h-8 w-8 text-primary" />
        </div>
      </div>
      <div className="absolute top-40 right-20 animate-bounce delay-2000">
        <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
          <Shield className="h-6 w-6 text-success" />
        </div>
      </div>
      <div className="absolute bottom-40 left-20 animate-bounce delay-3000">
        <div className="w-14 h-14 bg-info/20 rounded-full flex items-center justify-center">
          <Users className="h-7 w-7 text-info" />
        </div>
      </div>
    </section>
  );
}