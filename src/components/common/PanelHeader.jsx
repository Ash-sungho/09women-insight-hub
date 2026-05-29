import { Bell, ChevronDown } from "lucide-react";

function PanelHeader({ title, meta, action }) {
  return (
    <header className="panel-header">
      <div>
        <h2>{title}</h2>
        <span>{meta}</span>
      </div>
      {action ? (
        <button type="button">
          {action}
          <ChevronDown size={15} />
        </button>
      ) : (
        <button className="icon-button small" aria-label={`${title} 알림`} title="알림" type="button">
          <Bell size={15} />
        </button>
      )}
    </header>
  );
}

export default PanelHeader;
