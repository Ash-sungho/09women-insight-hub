import PanelHeader from "../common/PanelHeader.jsx";

function FunnelPanel({ title, meta, rows }) {
  return (
    <article className="panel">
      <PanelHeader title={title} meta={meta} />
      <div className="funnel-list">
        {rows.map(([name, value], index) => {
          const width = `${Math.max((value / rows[0][1]) * 100, 10)}%`;
          return (
            <div className="funnel-row" key={name}>
              <div>
                <span>{name}</span>
                <strong>{value.toLocaleString("ko-KR")}</strong>
              </div>
              <div className="funnel-bar">
                <i style={{ width }} />
              </div>
              {index > 0 && <small>{Math.round((value / rows[index - 1][1]) * 100)}%</small>}
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default FunnelPanel;
