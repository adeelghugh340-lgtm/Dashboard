
"use client";

import React from "react";
import StateGrid from "../Dashboard/StateGrid";
import ChartSection from "../Dashboard/ChartSection";
import TableSection from "../Dashboard/TableSection";
import ActivityFeed from "../Dashboard/ActivityFeed";

const Dashboard = () => {
  return (
    <div className="space-y-6">

      {/* Stats Cards */}
      <StateGrid />

      {/* Charts */}
      <ChartSection />

      {/* Table + Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent Orders + Top Products */}
        <div className="xl:col-span-2">
          <TableSection />
        </div>

        {/* Activity Feed */}
        <div>
          <ActivityFeed />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
 