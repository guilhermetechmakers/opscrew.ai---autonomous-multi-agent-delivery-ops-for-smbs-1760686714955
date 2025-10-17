export interface Project {
  id: string;
  name: string;
  description: string;
  status: "planning" | "active" | "on-hold" | "completed" | "cancelled";
  progress: number;
  team: {
    name: string;
    size: number;
  };
  dueDate: Date;
  priority: "low" | "medium" | "high" | "urgent";
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProjectInput {
  name: string;
  description: string;
  team: {
    name: string;
    size: number;
  };
  dueDate: Date;
  priority: "low" | "medium" | "high" | "urgent";
}

export interface UpdateProjectInput {
  id: string;
  name?: string;
  description?: string;
  status?: Project["status"];
  progress?: number;
  team?: Project["team"];
  dueDate?: Date;
  priority?: Project["priority"];
}