function ServiceCard({ service, onUpdate }) {
  return (
    <div className={`card ${service.status}`}>
      <span className="badge">{service.status}</span>

      <h3>{service.name}</h3>
      <p>Dependencies: {service.dependsOn.length || "None"}</p>

      <button onClick={() => onUpdate(service.id, "Healthy")}>
        Mark Healthy
      </button>

      <button
        className="danger"
        onClick={() => onUpdate(service.id, "Down")}
      >
        Simulate Failure
      </button>
    </div>
  );
}

export default ServiceCard;
