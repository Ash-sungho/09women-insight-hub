import { ArrowDownRight, ArrowUpRight } from "lucide-react";

function KpiGrid({ dashboard }) {
  return (
    <section className="kpi-grid">
      {dashboard.kpis.map(([label, value, delta, positive, Icon]) => (
        <article className="kpi-card" key={label}>
          <div className="kpi-icon" style={{ color: dashboard.accent }}>
            <Icon size={22} />
          </div>
          <span>{label}</span>
          <strong>{value}</strong>
          <small className={positive ? "up" : "down"}>
            {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
            {delta} 계획 대비
          </small>
        </article>
      ))}
    </section>
  );
}

export default KpiGrid;
