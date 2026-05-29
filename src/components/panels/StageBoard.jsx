import { Layers } from "lucide-react";
import PanelHeader from "../common/PanelHeader.jsx";

function StageBoard({ title, meta, rows, accent }) {
  return (
    <article className="panel">
      <PanelHeader title={title} meta={meta} />
      <div className="stage-grid">
        {rows.map(([name, value]) => (
          <div key={name}>
            <Layers size={18} />
            <span>{name}</span>
            <strong style={{ color: accent }}>{value}건</strong>
          </div>
        ))}
      </div>
    </article>
  );
}

export default StageBoard;
