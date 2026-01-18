export const initialServices = [
  { id: "db", name: "Database", baseStatus: "Healthy", dependsOn: [] },
  { id: "cache", name: "Cache", baseStatus: "Healthy", dependsOn: ["db"] },
  { id: "api", name: "API Service", baseStatus: "Healthy", dependsOn: ["db", "cache"] },
  { id: "frontend", name: "Frontend", baseStatus: "Healthy", dependsOn: ["api"] }
];
