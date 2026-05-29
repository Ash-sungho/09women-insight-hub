import { useMemo, useState } from "react";
import KpiGrid from "./components/layout/KpiGrid.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import SummaryStrip from "./components/layout/SummaryStrip.jsx";
import Topbar from "./components/layout/Topbar.jsx";
import TeamDashboard from "./components/teamDashboards/TeamDashboard.jsx";
import { dashboards, months } from "./data/dashboardData.jsx";

function App() {
  const [activeTeam, setActiveTeam] = useState("marketing");
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const dashboard = dashboards[activeTeam];

  const trendData = useMemo(
    () =>
      months.map((month, index) => ({
        month,
        value: dashboard.trend[index],
        target: Math.round(dashboard.trend[index] * 0.86),
        assist: Math.round(dashboard.trend[index] * 0.31),
      })),
    [dashboard],
  );

  return (
    <main className={`dashboard-shell ${drawerOpen ? "" : "drawer-collapsed"} ${darkMode ? "dark-mode" : ""}`}>
      <Sidebar
        dashboards={dashboards}
        activeTeam={activeTeam}
        drawerOpen={drawerOpen}
        onSelectTeam={setActiveTeam}
        onToggleDrawer={() => setDrawerOpen((current) => !current)}
      />

      <section className="content">
        <Topbar
          dashboard={dashboard}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((current) => !current)}
        />
        <SummaryStrip dashboard={dashboard} />
        <KpiGrid dashboard={dashboard} />
        <TeamDashboard activeTeam={activeTeam} dashboard={dashboard} trendData={trendData} />
      </section>
    </main>
  );
}

export default App;
