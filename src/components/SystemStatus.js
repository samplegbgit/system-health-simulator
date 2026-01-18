function SystemStatus({ status }) {
  const color =
    status === "STABLE"
      ? "rgba(22,163,74,0.15)"
      : status === "UNSTABLE"
      ? "rgba(245,158,11,0.15)"
      : "rgba(220,38,38,0.15)";

  return (
    <div className="system" style={{ background: color }}>
      <strong>System Health:</strong> {status}
    </div>
  );
}

export default SystemStatus;
