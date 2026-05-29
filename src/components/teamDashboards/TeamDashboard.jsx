import FashionDashboard from "./FashionDashboard.jsx";
import CustomerDashboard from "./CustomerDashboard.jsx";
import LogisticsDashboard from "./LogisticsDashboard.jsx";
import MarketingDashboard from "./MarketingDashboard.jsx";
import ProductionDashboard from "./ProductionDashboard.jsx";
import StylistDashboard from "./StylistDashboard.jsx";
import SupportDashboard from "./SupportDashboard.jsx";
import WebDashboard from "./WebDashboard.jsx";

function TeamDashboard({ activeTeam, dashboard, trendData }) {
  if (activeTeam === "marketing") {
    return <MarketingDashboard dashboard={dashboard} trendData={trendData} />;
  }

  if (activeTeam === "fashion") {
    return <FashionDashboard dashboard={dashboard} trendData={trendData} />;
  }

  if (activeTeam === "stylist") {
    return <StylistDashboard dashboard={dashboard} trendData={trendData} />;
  }

  if (activeTeam === "web") {
    return <WebDashboard dashboard={dashboard} trendData={trendData} />;
  }

  if (activeTeam === "logistics") {
    return <LogisticsDashboard dashboard={dashboard} trendData={trendData} />;
  }

  if (activeTeam === "production") {
    return <ProductionDashboard dashboard={dashboard} trendData={trendData} />;
  }

  if (activeTeam === "customer") {
    return <CustomerDashboard dashboard={dashboard} trendData={trendData} />;
  }

  return <SupportDashboard dashboard={dashboard} trendData={trendData} />;
}

export default TeamDashboard;
