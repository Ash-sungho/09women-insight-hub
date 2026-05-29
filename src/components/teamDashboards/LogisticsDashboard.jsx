import BarPanel from "../panels/BarPanel.jsx";
import CardStack from "../panels/CardStack.jsx";
import ProgressList from "../panels/ProgressList.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function LogisticsDashboard({ dashboard, trendData }) {
  return (
    <section className="dashboard-grid logistics-layout">
      <TrendPanel title="출고 처리량 추이" meta="월별 출고 / 목표 / 회수" data={trendData} accent={dashboard.accent} />
      <BarPanel title="물류센터별 처리 현황" meta="처리량 / 정시율" data={dashboard.centers} accent={dashboard.accent} />
      <ProgressList title="배송 운영 플로우" meta="오늘 기준" rows={dashboard.delivery} accent={dashboard.accent} />
      <CardStack title="물류 리스크" meta="병목 확인" cards={dashboard.cards} />
    </section>
  );
}

export default LogisticsDashboard;
