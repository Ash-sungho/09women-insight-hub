import { Image } from "lucide-react";
import PanelHeader from "../common/PanelHeader.jsx";

function LookGrid({ title, meta, looks, accent }) {
  return (
    <article className="panel look-panel">
      <PanelHeader title={title} meta={meta} />
      <div className="look-grid">
        {looks.map(([name, count, detail]) => (
          <div key={name}>
            <Image size={19} />
            <strong>{name}</strong>
            <span>{count}룩</span>
            <small style={{ color: accent }}>{detail}</small>
          </div>
        ))}
      </div>
    </article>
  );
}

export default LookGrid;
