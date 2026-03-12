export type Trend = "up" | "down";

export type MetricCard = {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: Trend;
  detail: string;
  report: string;
  tone: "brand" | "accent" | "slate" | "ink";
};

export type ActivityItem = {
  id: string;
  author: string;
  role: string;
  company: string;
  type: "sync" | "alert" | "automation" | "client";
  content: string;
  timestamp: string;
  likes: number;
  replies: number;
  tag: string;
};

export type ContactTimelineItem = {
  title: string;
  date: string;
  detail: string;
};

export type Contact = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  status: "Lead" | "Pilot" | "Active" | "Retainer";
  stage: string;
  owner: string;
  value: string;
  health: "Hot" | "Steady" | "Watch";
  tags: string[];
  lastTouch: string;
  nextStep: string;
  notes: string[];
  timeline: ContactTimelineItem[];
  score: number;
};

export type DealStage =
  | "Discovery"
  | "Scope"
  | "Proposal"
  | "Negotiation"
  | "Won";

export type Deal = {
  id: string;
  name: string;
  company: string;
  value: number;
  owner: string;
  priority: "High" | "Medium" | "Low";
  health: "Hot" | "Steady" | "Risk";
  stage: DealStage;
  closeDate: string;
  winRate: number;
  tags: string[];
  notes: string[];
};

export type PerformancePoint = {
  label: string;
  pipeline: number;
  revenue: number;
  automations: number;
  conversions: number;
  response: number;
};

export type SourcePoint = {
  label: string;
  value: number;
  share: string;
};

export type ToolModule = {
  id: string;
  name: string;
  category: string;
  status: "Live" | "Preview" | "Beta";
  impact: string;
  summary: string;
  outputs: string[];
  signal: string;
};

export type TaskItem = {
  id: string;
  title: string;
  account: string;
  owner: string;
  due: string;
  priority: "High" | "Medium" | "Low";
  status: "Todo" | "In Progress" | "Review" | "Done";
  notes: string;
};

export type MessageThread = {
  id: string;
  sender: string;
  company: string;
  preview: string;
  channel: "Email" | "Slack" | "System";
  time: string;
  unread: boolean;
  detail: string;
  tags: string[];
};

export type NotificationItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  level: "Info" | "Watch" | "Critical";
};

export type PlanTier = {
  id: string;
  name: string;
  price: string;
  description: string;
  seats: string;
  cta: string;
  features: string[];
  featured?: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  focus: string;
  location: string;
  status: "Online" | "In Review" | "Offline";
  utilization: number;
  initials: string;
};

export type Integration = {
  id: string;
  name: string;
  detail: string;
  status: "Connected" | "Needs Review" | "Optional";
};

export type CommandItem = {
  id: string;
  title: string;
  group: "Commands" | "Screens" | "Tools" | "Reports";
  hint: string;
  href?: string;
  action?: "billing" | "new-lead" | "new-task" | "invite" | "report";
};
