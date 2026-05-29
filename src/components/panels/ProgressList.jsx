import PanelHeader from "../common/PanelHeader.jsx";

function ProgressList({ title, meta, rows, accent }) {
  return (
    <article className="panel">
      <PanelHeader title={title} meta={meta} />
      <div className="progress-list">
        {rows.map(([name, detail, progress, status]) => (
          <div key={name}>
            <div className="progress-row-head">
              <strong>{name}</strong>
              <span>{detail}</span>
            </div>
            <div className="progress-line">
              <i style={{ width: `${progress}%`, background: accent }} />
            </div>
            <small>
              {status ? `${status} · ` : ""}
              {progress}%
            </small>
          </div>
        ))}
      </div>
    </article>
  );
}

export default ProgressList;
