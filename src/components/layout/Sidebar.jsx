import { BarChart3, PanelLeftClose, PanelLeftOpen } from "lucide-react";

const brandTags = ["NEW", "BEST", "MADE", "120 SIZE"];

function Sidebar({ dashboards, activeTeam, drawerOpen, onSelectTeam, onToggleDrawer }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <BarChart3 size={24} />
        </div>
        <div className="drawer-label">
          <strong>09WOMEN</strong>
          <span>공구우먼 팀별 리포트</span>
        </div>
      </div>

      <div className="brand-tags drawer-label" aria-label="09women category tone">
        {brandTags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <button
        className="drawer-toggle"
        onClick={onToggleDrawer}
        type="button"
        aria-label={drawerOpen ? "왼쪽 탭 접기" : "왼쪽 탭 펼치기"}
        title={drawerOpen ? "접기" : "펼치기"}
      >
        {drawerOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
        <span className="drawer-label">{drawerOpen ? "탭 접기" : "탭 펼치기"}</span>
      </button>

      <nav className="nav-list" aria-label="팀 대시보드 탭">
        {Object.entries(dashboards).map(([id, item]) => {
          const Icon = item.icon;
          return (
            <button
              className={activeTeam === id ? "active" : ""}
              key={id}
              onClick={() => onSelectTeam(id)}
              type="button"
              title={item.label}
            >
              <Icon size={18} />
              <span className="drawer-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
