import { toPieData } from "../../utils/dashboardUtils.js";
import BarPanel from "../panels/BarPanel.jsx";
import CardStack from "../panels/CardStack.jsx";
import PiePanel from "../panels/PiePanel.jsx";
import ProgressList from "../panels/ProgressList.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function CustomerDashboard({ dashboard, trendData }) {
  const channelData = toPieData(dashboard.channels);

  return (
    <section className="dashboard-grid customer-layout">
      <TrendPanel title="고객 만족도 추이" meta="월별 만족도 / 목표 / 해결률" data={trendData} accent={dashboard.accent} />
      <PiePanel title="문의 채널 비중" meta="최근 30일" data={channelData} />
      <BarPanel title="VOC 유형별 현황" meta="문의량 / 처리 점수" data={dashboard.voc} accent={dashboard.accent} />
      <ProgressList title="상담 SLA" meta="처리 우선순위" rows={dashboard.sla} accent={dashboard.accent} />
      <CardStack title="고객 경험 이슈" meta="확인 필요" cards={dashboard.cards} />
    </section>
  );
}

export default CustomerDashboard;
