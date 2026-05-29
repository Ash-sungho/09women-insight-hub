import { toPieData } from "../../utils/dashboardUtils.js";
import CardStack from "../panels/CardStack.jsx";
import FunnelPanel from "../panels/FunnelPanel.jsx";
import PiePanel from "../panels/PiePanel.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function MarketingDashboard({ dashboard, trendData }) {
  const mixData = toPieData(dashboard.mix);

  return (
    <section className="dashboard-grid marketing-layout">
      <TrendPanel title="캠페인 매출 추이" meta="월별 매출 / 목표 / 효율" data={trendData} accent={dashboard.accent} />
      <PiePanel title="채널별 예산 비중" meta="이번 분기" data={mixData} />
      <FunnelPanel title="구매 퍼널" meta="최근 30일" rows={dashboard.funnel} />
      <CardStack title="캠페인 우선순위" meta="운영 상태" cards={dashboard.cards} />
    </section>
  );
}

export default MarketingDashboard;
