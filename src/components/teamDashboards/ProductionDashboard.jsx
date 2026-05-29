import BarPanel from "../panels/BarPanel.jsx";
import CardStack from "../panels/CardStack.jsx";
import ProgressList from "../panels/ProgressList.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function ProductionDashboard({ dashboard, trendData }) {
  return (
    <section className="dashboard-grid production-layout">
      <TrendPanel title="생산 실적 추이" meta="월별 생산 / 계획 / 품질" data={trendData} accent={dashboard.accent} />
      <BarPanel title="라인별 생산 현황" meta="생산량 / 효율 점수" data={dashboard.lines} accent={dashboard.accent} />
      <ProgressList title="공정 진행률" meta="작업 지시 기준" rows={dashboard.process} accent={dashboard.accent} />
      <CardStack title="생산 리스크" meta="납기 및 품질" cards={dashboard.cards} />
    </section>
  );
}

export default ProductionDashboard;
