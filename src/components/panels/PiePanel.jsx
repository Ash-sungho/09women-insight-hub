import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import ChartTooltip from "../common/ChartTooltip.jsx";
import PanelHeader from "../common/PanelHeader.jsx";

function PiePanel({ title, meta, data }) {
  return (
    <article className="panel">
      <PanelHeader title={title} meta={meta} />
      <div className="chart-wrap donut">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={58} outerRadius={86} paddingAngle={3}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip suffix="%" />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="legend-list">
        {data.map((item) => (
          <div key={item.name}>
            <i style={{ background: item.color }} />
            <span>{item.name}</span>
            <strong>{item.value}%</strong>
          </div>
        ))}
      </div>
    </article>
  );
}

export default PiePanel;
