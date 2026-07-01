
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const SalesChart = () => {
  const data = [
    { name: "Electronics", value: 45, color: "#3b82f6" },
    { name: "Clothing", value: 30, color: "#8b5cf6" },
    { name: "Books", value: 15, color: "#10b981" },
    { name: "Other", value: 10, color: "#f59e0b" },
  ];

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">
          Sales by Category
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Product Distribution
        </p>
      </div>

      {/* Chart */}
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((item, index) => (
                <Cell
                  key={index}
                  fill={item.color}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => `${value}%`}
              contentStyle={{
                backgroundColor: "rgba(255,255,255,.95)",
                border: "none",
                borderRadius: "12px",
                boxShadow: "0 10px 30px rgba(0,0,0,.15)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-3 mt-4">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-sm text-slate-600 dark:text-slate-400">
                {item.name}
              </span>
            </div>

            <span className="text-sm font-semibold text-slate-800 dark:text-white">
              {item.value}%
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SalesChart;