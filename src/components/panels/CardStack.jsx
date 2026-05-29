import { AlertTriangle } from "lucide-react";
import { statusToClass } from "../../utils/dashboardUtils.js";
import PanelHeader from "../common/PanelHeader.jsx";

function CardStack({ title, meta, cards }) {
  return (
    <article className="panel alert-panel">
      <PanelHeader title={title} meta={meta} />
      <div className="risk-list">
        {cards.map(([item, metric, level]) => (
          <div key={item}>
            <AlertTriangle size={18} />
            <div>
              <strong>{item}</strong>
              <span>{metric}</span>
            </div>
            <em className={`status ${statusToClass(level)}`}>{level}</em>
          </div>
        ))}
      </div>
    </article>
  );
}

export default CardStack;
