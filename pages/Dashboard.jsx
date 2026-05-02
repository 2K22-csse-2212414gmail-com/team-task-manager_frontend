import React, { useEffect, useState } from "react";
import AppShell from "../component/layout/AppShell";
import DashboardCards from "../component/dashboard/DashboardCards";
import OverdueTasks from "../component/dashboard/OverdueTasks";
import { fetchMyTaskStats } from "../api/taskApi";

function Dashboard({ user }) {
  const [stats, setStats] = useState({
    counts: { TODO: 0, IN_PROGRESS: 0, DONE: 0 },
    overdue: [],
    total: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyTaskStats()
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.error("Failed to load stats", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const { counts, overdue, total } = stats;

  return (
    <AppShell
      user={user}
      title="Dashboard"
      subtitle="Overview of your assigned tasks and what needs attention."
    >
      <DashboardCards counts={counts} total={total} />
      <OverdueTasks overdue={overdue} loading={loading} />
    </AppShell>
  );
}

export default Dashboard;