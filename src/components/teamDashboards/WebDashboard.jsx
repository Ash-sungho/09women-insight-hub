import BarPanel from "../panels/BarPanel.jsx";
import CardStack from "../panels/CardStack.jsx";
import MetricTiles from "../panels/MetricTiles.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function WebDashboard({ dashboard, trendData }) {
  return (
    <section className="dashboard-grid web-layout">
      <TrendPanel title="웹 전환 성과" meta="월별 랜딩 성과" data={trendData} accent={dashboard.accent} />
      <BarPanel title="페이지별 개선 우선순위" meta="작업량 / 품질 점수" data={dashboard.pages} accent={dashboard.accent} />
      <MetricTiles title="UX 품질 지표" meta="Core Web / QA" rows={dashboard.ux} />
      <CardStack title="릴리즈 보드" meta="디자인/퍼블리싱" cards={dashboard.cards} />
    </section>
  );
}

export default WebDashboard;
