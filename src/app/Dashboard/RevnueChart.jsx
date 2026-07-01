
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const RevenueChart = () => {
  const data = [
    { month: "Jan", revenue: 45000, expenses: 32000 },
    { month: "Feb", revenue: 52000, expenses: 38000 },
    { month: "Mar", revenue: 48000, expenses: 35000 },
    { month: "Apr", revenue: 61000, expenses: 32000 },
    { month: "May", revenue: 55000, expenses: 42000 },
    { month: "Jun", revenue: 67000, expenses: 40000 },
    { month: "Jul", revenue: 72000, expenses: 45000 },
    { month: "Aug", revenue: 69000, expenses: 48000 },
    { month: "Sep", revenue: 78000, expenses: 46000 },
    { month: "Oct", revenue: 74000, expenses: 55000 },
    { month: "Nov", revenue: 82000, expenses: 50000 },
    { month: "Dec", revenue: 89000, expenses: 58000 },
  ];

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">
            Revenue Chart
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly Revenue & Expenses
          </p>
        </div>

        <div className="flex items-center gap-5">

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
            <span className="text-sm text-slate-600 dark:text-slate-400">
              Revenue
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-slate-400 to-slate-500" />
            <span className="text-sm text-slate-600 dark:text-slate-400">
              Expenses
            </span>
          </div>

        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>

              <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#cbd5e1"
              opacity={0.4}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              stroke="#64748b"
              fontSize={12}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(value) => `$${value / 1000}k`}
            />

            <Tooltip
              formatter={(value) => [`$${value.toLocaleString()}`, ""]}
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.95)",
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 10px 30px rgba(0,0,0,.15)",
              }}
            />

            <Bar
              dataKey="revenue"
              fill="url(#revenueGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={35}
            />

            <Bar
              dataKey="expenses"
              fill="url(#expensesGradient)"
              radius={[6, 6, 0, 0]}
              maxBarSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;