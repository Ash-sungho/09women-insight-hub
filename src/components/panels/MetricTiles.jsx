import { MousePointerClick } from "lucide-react";
import { statusToClass } from "../../utils/dashboardUtils.js";
import PanelHeader from "../common/PanelHeader.jsx";

function MetricTiles({ title, meta, rows }) {
  return (
    <article className="panel">
      <PanelHeader title={title} meta={meta} />
      <div className="metric-tiles">
        {rows.map(([label, value, status]) => (
          <div key={label}>
            <MousePointerClick size={18} />
            <span>{label}</span>
            <strong>{value}</strong>
            <em className={`status ${statusToClass(status)}`}>{status}</em>
          </div>
        ))}
      </div>
    </article>
  );
}

export default MetricTiles;
