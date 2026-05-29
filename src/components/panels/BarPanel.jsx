import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ChartTooltip from "../common/ChartTooltip.jsx";
import PanelHeader from "../common/PanelHeader.jsx";

function BarPanel({ title, meta, data, accent }) {
  const chartData = data.map(([name, current, score]) => ({ name, current, score }));

  return (
    <article className="panel">
      <PanelHeader title={title} meta={meta} />
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid stroke="#e5e7eb" horizontal={false} />
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={76} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="current" name="수량" fill={accent} radius={4} />
            <Bar dataKey="score" name="점수" fill="#cbd5e1" radius={4} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}

export default BarPanel;
