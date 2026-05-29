import BarPanel from "../panels/BarPanel.jsx";
import CardStack from "../panels/CardStack.jsx";
import StageBoard from "../panels/StageBoard.jsx";
import TrendPanel from "../panels/TrendPanel.jsx";

function FashionDashboard({ dashboard, trendData }) {
  return (
    <section className="dashboard-grid fashion-layout">
      <TrendPanel title="신상품 기획 생산성" meta="월별 SKU 기획량" data={trendData} accent={dashboard.accent} />
      <BarPanel title="카테고리별 디자인 현황" meta="수량 / 승인율" data={dashboard.categories} accent={dashboard.accent} />
      <StageBoard title="샘플 파이프라인" meta="진행 단계별 건수" rows={dashboard.pipeline} accent={dashboard.accent} />
      <CardStack title="디자인 이슈" meta="확인 필요" cards={dashboard.cards} />
    </section>
  );
}

export default FashionDashboard;
