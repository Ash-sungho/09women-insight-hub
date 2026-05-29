import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartTooltip from "../common/ChartTooltip.jsx";
import PanelHeader from "../common/PanelHeader.jsx";

function TrendPanel({ title, meta, data, accent }) {
  return (
    <article className="panel trend-panel">
      <PanelHeader title={title} meta={meta} action="월간" />
      <div className="chart-wrap tall">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid stroke="#e5e7eb" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Legend />
            <Area type="monotone" dataKey="target" name="목표" fill="#dbeafe" stroke="#60a5fa" />
            <Bar dataKey="value" name="실적" barSize={22} fill={accent} radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="assist" name="보조지표" stroke="#0f766e" strokeWidth={3} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}

export default TrendPanel;
