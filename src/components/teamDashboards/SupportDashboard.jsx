import BarPanel from "../panels/BarPanel.jsx";
import CardStack from "../panels/CardStack.jsx";
import ProgressList from "../panels/ProgressList.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function SupportDashboard({ dashboard, trendData }) {
  return (
    <section className="dashboard-grid support-layout">
      <TrendPanel title="예산 집행 추이" meta="월별 집행액" data={trendData} accent={dashboard.accent} />
      <BarPanel title="부문별 예산 현황" meta="집행액 / 집행률" data={dashboard.budget} accent={dashboard.accent} />
      <ProgressList title="결재 및 지원 업무" meta="진행률" rows={dashboard.approvals} accent={dashboard.accent} />
      <CardStack title="관리 리스크" meta="이번 주 확인" cards={dashboard.cards} />
    </section>
  );
}

export default SupportDashboard;
