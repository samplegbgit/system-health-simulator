export function calculateHealth(services) {
  return services.map(service => {
    if (service.dependsOn.length === 0) {
      return { ...service, status: service.baseStatus };
    }

    const dependencies = service.dependsOn.map(dep =>
      services.find(s => s.id === dep)
    );

    const downCount = dependencies.filter(d => d.status === "Down").length;

    if (downCount === dependencies.length) {
      return { ...service, status: "Down" };
    }

    if (downCount > 0) {
      return { ...service, status: "Degraded" };
    }

    return { ...service, status: service.baseStatus };
  });
}

export function systemHealth(services) {
  if (services.some(s => s.status === "Down")) return "CRITICAL";
  if (services.some(s => s.status === "Degraded")) return "UNSTABLE";
  return "STABLE";
}
