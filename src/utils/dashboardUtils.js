import { chartColors } from "../data/dashboardData.jsx";

export function toPieData(rows) {
  return rows.map(([name, value], index) => ({
    name,
    value,
    color: chartColors[index],
  }));
}

export function statusToClass(status) {
  if (status === "정상") return "healthy";
  if (status === "주의") return "watch";
  return "review";
}
