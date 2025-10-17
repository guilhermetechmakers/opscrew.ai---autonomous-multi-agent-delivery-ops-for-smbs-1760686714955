import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import type { LucideIcon } from "lucide-react";
import {
  FolderOpen,
  CheckSquare,
  MessageSquare,
  Rocket,
  Headphones,
} from "lucide-react";

interface ActivityItem {
  id: string;
  type: "project" | "task" | "meeting" | "deployment" | "support";
  title: string;
  description: string;
  user: {
    name: string;
    avatar?: string;
    initials: string;
  };
  timestamp: Date;
  status?: "success" | "warning" | "error" | "info";
}

interface ActivityFeedProps {
  activities: ActivityItem[];
  className?: string;
  style?: React.CSSProperties;
}

const activityIcons: Record<ActivityItem["type"], LucideIcon> = {
  project: FolderOpen,
  task: CheckSquare,
  meeting: MessageSquare,
  deployment: Rocket,
  support: Headphones,
};


export function ActivityFeed({ activities, className }: ActivityFeedProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/50 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={activity.user.avatar} />
                    <AvatarFallback className="text-xs">
                      {activity.user.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-card border-2 border-background flex items-center justify-center">
                    <Icon className="h-2.5 w-2.5 text-muted-foreground" />
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-foreground">
                    {activity.title}
                  </p>
                  {activity.status && (
                    <Badge
                      variant={
                        activity.status === "success"
                          ? "success"
                          : activity.status === "warning"
                          ? "warning"
                          : activity.status === "error"
                          ? "destructive"
                          : "info"
                      }
                      className="text-xs"
                    >
                      {activity.status}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {activity.description}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-xs text-muted-foreground">
                    {activity.user.name}
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}