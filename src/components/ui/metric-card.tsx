import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: "increase" | "decrease" | "neutral";
  };
  icon?: LucideIcon;
  description?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function MetricCard({
  title,
  value,
  change,
  icon: Icon,
  description,
  className,
}: MetricCardProps) {
  return (
    <Card className={cn("card-hover", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {Icon && (
          <Icon className="h-4 w-4 text-muted-foreground" />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">
          {typeof value === "number" ? (
            <span className="numeric-lg">{value.toLocaleString()}</span>
          ) : (
            value
          )}
        </div>
        {change && (
          <div className="flex items-center space-x-1 text-xs">
            <span
              className={cn(
                "font-medium",
                change.type === "increase" && "text-success",
                change.type === "decrease" && "text-destructive",
                change.type === "neutral" && "text-muted-foreground"
              )}
            >
              {change.type === "increase" && "+"}
              {change.value}%
            </span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        )}
        {description && (
          <p className="text-xs text-muted-foreground mt-1">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}