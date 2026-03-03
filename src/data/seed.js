const proj1 = "proj-001";
const proj2 = "proj-002";
const task1 = "task-001";
const task2 = "task-002";
const task3 = "task-003";
const task4 = "task-004";
const task5 = "task-005";

const projects = [
  {
    id: proj1,
    name: "Website Redesign",
    description: "Revamp the company marketing website",
    status: "ACTIVE",
    createdAt: new Date("2024-01-15").toISOString(),
    updatedAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: proj2,
    name: "Mobile App",
    description: "Build the iOS and Android application",
    status: "ACTIVE",
    createdAt: new Date("2024-02-01").toISOString(),
    updatedAt: new Date("2024-02-01").toISOString(),
  },
];

const tasks = [
  {
    id: task1,
    title: "Design new homepage",
    description: "Create wireframes and high-fidelity mockups",
    status: "DONE",
    priority: "HIGH",
    projectId: proj1,
    dueDate: "2024-02-01",
    createdAt: new Date("2024-01-16").toISOString(),
    updatedAt: new Date("2024-01-16").toISOString(),
  },
  {
    id: task2,
    title: "Implement React components",
    description: "Build all UI components from the design file",
    status: "IN_PROGRESS",
    priority: "HIGH",
    projectId: proj1,
    dueDate: "2024-02-20",
    createdAt: new Date("2024-01-17").toISOString(),
    updatedAt: new Date("2024-01-17").toISOString(),
  },
  {
    id: task3,
    title: "SEO audit",
    description: null,
    status: "TODO",
    priority: "MEDIUM",
    projectId: proj1,
    dueDate: null,
    createdAt: new Date("2024-01-18").toISOString(),
    updatedAt: new Date("2024-01-18").toISOString(),
  },
  {
    id: task4,
    title: "Set up push notifications",
    description: "Integrate Firebase Cloud Messaging",
    status: "TODO",
    priority: "URGENT",
    projectId: proj2,
    dueDate: "2024-03-01",
    createdAt: new Date("2024-02-02").toISOString(),
    updatedAt: new Date("2024-02-02").toISOString(),
  },
  {
    id: task5,
    title: "Design onboarding flow",
    description: null,
    status: "IN_REVIEW",
    priority: "MEDIUM",
    projectId: proj2,
    dueDate: null,
    createdAt: new Date("2024-02-03").toISOString(),
    updatedAt: new Date("2024-02-03").toISOString(),
  },
];

module.exports = { projects, tasks };