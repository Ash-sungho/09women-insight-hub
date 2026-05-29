import { RefreshCw } from "lucide-react";

function SummaryStrip({ dashboard }) {
  return (
    <section className="summary-strip">
      <div>
        <span>팀 업무 범위</span>
        <strong>{dashboard.scope}</strong>
      </div>
      <div>
        <span>데이터 동기화</span>
        <strong>{dashboard.sync}</strong>
      </div>
      <button type="button">
        <RefreshCw size={16} />
        새로고침
      </button>
    </section>
  );
}

export default SummaryStrip;
