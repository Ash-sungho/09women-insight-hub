import CardStack from "../panels/CardStack.jsx";
import LookGrid from "../panels/LookGrid.jsx";
import ProgressList from "../panels/ProgressList.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function StylistDashboard({ dashboard, trendData }) {
  return (
    <section className="dashboard-grid stylist-layout">
      <TrendPanel title="스타일링 콘텐츠 생산량" meta="월별 완성 룩" data={trendData} accent={dashboard.accent} />
      <LookGrid title="인기 스타일 테마" meta="성과 좋은 룩" looks={dashboard.looks} accent={dashboard.accent} />
      <ProgressList title="촬영 진행 현황" meta="오늘 기준" rows={dashboard.shoots} accent={dashboard.accent} />
      <CardStack title="스타일링 체크리스트" meta="대기 작업" cards={dashboard.cards} />
    </section>
  );
}

export default StylistDashboard;
