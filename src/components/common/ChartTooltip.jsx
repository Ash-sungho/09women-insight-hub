function ChartTooltip({ active, payload, label, suffix = "" }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="chart-tooltip">
      {label && <strong>{label}</strong>}
      {payload.map((entry) => (
        <span key={entry.name}>
          {entry.name}: {entry.value}
          {suffix}
        </span>
      ))}
    </div>
  );
}

export default ChartTooltip;
