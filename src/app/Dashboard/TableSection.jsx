
import React from "react";
import {
  MoreHorizontal,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

const recentOrders = [
  {
    id: "#3847",
    customer: "John Smith",
    product: "MacBook Pro 16",
    amount: "$2,399",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "#3848",
    customer: "Sarah Johnson",
    product: "iPhone 15 Pro",
    amount: "$1,399",
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "#3849",
    customer: "Mike Wilson",
    product: "AirPods Pro",
    amount: "$249",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "#3850",
    customer: "Emily Davis",
    product: "iPad Air",
    amount: "$599",
    status: "cancelled",
    date: "2024-01-15",
  },
];

const topProducts = [
  {
    name: "MacBook Pro 16",
    sales: 1247,
    revenue: "$2,987,530",
    trend: "up",
    change: "+12%",
  },
  {
    name: "iPhone 15 Pro",
    sales: 2156,
    revenue: "$2,587,044",
    trend: "up",
    change: "+8%",
  },
  {
    name: "AirPods Pro",
    sales: 3421,
    revenue: "$852,229",
    trend: "down",
    change: "-3%",
  },
  {
    name: "iPad Air",
    sales: 987,
    revenue: "$591,213",
    trend: "up",
    change: "+5%",
  },
];

const TableSection = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";

      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";

      case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";

      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    }
  };

  return (
    <div className="space-y-6">

      {/* Recent Orders */}

      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">

        <div className="flex items-center justify-between p-6 border-b border-slate-200/50 dark:border-slate-700/50">

          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
              Recent Orders
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Latest Customer Orders
            </p>
          </div>

          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-50 dark:bg-slate-800">

              <tr>
                <th className="p-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Order ID
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Customer
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Product
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Amount
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Status
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Action
                </th>
              </tr>

            </thead>

            <tbody>

              {recentOrders.map((order) => (

                <tr
                  key={order.id}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >

                  <td className="p-4 font-medium text-blue-600">
                    {order.id}
                  </td>

                  <td className="p-4 text-slate-800 dark:text-white">
                    {order.customer}
                  </td>

                  <td className="p-4 text-slate-800 dark:text-white">
                    {order.product}
                  </td>

                  <td className="p-4 text-slate-800 dark:text-white">
                    {order.amount}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                  </td>

                  <td className="p-4">
                    <button className="hover:text-blue-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Top Products */}

      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">

        <div className="flex items-center justify-between p-6 border-b border-slate-200/50 dark:border-slate-700/50">

          <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">
              Top Products
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Best Performing Products
            </p>
          </div>

          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All
          </button>

        </div>

        <div className="p-6 space-y-4">

          {topProducts.map((product, index) => (

            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >

              <div className="flex-1">

                <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                  {product.name}
                </h4>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {product.sales} Sales
                </p>

              </div>

              <div className="text-right">

                <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  {product.revenue}
                </p>

                <div className="flex items-center justify-end gap-1">

                  {product.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}

                  <span
                    className={`text-xs font-semibold ${
                      product.trend === "up"
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {product.change}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default TableSection;