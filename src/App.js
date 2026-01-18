import { useState, useEffect } from "react";
import { initialServices } from "./data/services";
import { calculateHealth, systemHealth } from "./logic/healthEngine";
import ServiceCard from "./components/ServiceCard";
import SystemStatus from "./components/SystemStatus";

function App() {
  const [services, setServices] = useState(
    initialServices.map(s => ({ ...s, status: s.baseStatus }))
  );

  useEffect(() => {
    setServices(prev => calculateHealth(prev));
  }, []);

  const updateBaseStatus = (id, status) => {
    const updated = services.map(s =>
      s.id === id ? { ...s, baseStatus: status } : s
    );
    setServices(calculateHealth(updated));
  };

  return (
    <div className="container">
      <h2>System Health Simulator</h2>

      <SystemStatus status={systemHealth(services)} />

      {services.map(service => (
        <ServiceCard
          key={service.id}
          service={service}
          onUpdate={updateBaseStatus}
        />
      ))}
    </div>
  );
}

export default App;
