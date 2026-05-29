import { CalendarDays, Download, Filter, Moon, Search, Sun } from "lucide-react";

const quickFilters = ["MADE", "BEST", "신상", "무료배송"];

function Topbar({ dashboard, darkMode, onToggleDarkMode }) {
  return (
    <header className={`topbar team-${dashboard.tone}`}>
      <div>
        <p className="eyebrow">09WOMEN INTERNAL ANALYTICS</p>
        <h1>{dashboard.label} 대시보드</h1>
        <p className="intro">{dashboard.description}</p>
        <div className="quick-filters" aria-label="09women quick filters">
          {quickFilters.map((filter) => (
            <span key={filter}>{filter}</span>
          ))}
        </div>
      </div>
      <div className="topbar-actions">
        <label className="search-box">
          <Search size={17} />
          <input placeholder="상품, 캠페인, 업무 검색" />
        </label>
        <button className="icon-button" aria-label="기간 선택" title="기간 선택">
          <CalendarDays size={18} />
        </button>
        <button className="icon-button" aria-label="필터" title="필터">
          <Filter size={18} />
        </button>
        <button
          className="theme-toggle"
          onClick={onToggleDarkMode}
          type="button"
          aria-pressed={darkMode}
          aria-label={darkMode ? "라이트모드로 전환" : "다크모드로 전환"}
          title={darkMode ? "라이트모드" : "다크모드"}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {darkMode ? "라이트" : "다크"}
        </button>
        <button className="primary-button">
          <Download size={18} />
          리포트
        </button>
      </div>
    </header>
  );
}

export default Topbar;
