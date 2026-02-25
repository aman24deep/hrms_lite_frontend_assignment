import { useState, useEffect } from "react";
import { toast } from "sonner";
import { DashboardStatsCards } from "../components/DashboardStatsCards";
import { MonthlyAttendanceReport } from "../components/MonthlyAttendanceReport";
import {
  getTotalEmployees,
  getTodayAttendanceStats,
} from "../services/dashboardService";

export default function DashboardPage() {
  const [totalEmployees, setTotalEmployees] = useState(null);
  const [todayStats, setTodayStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [employeesCount, todayData] = await Promise.all([
          getTotalEmployees(),
          getTodayAttendanceStats(),
        ]);

        setTotalEmployees(employeesCount);
        setTodayStats(todayData);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="container mx-auto  pr-4 space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of employees and attendance
        </p>
      </div>

      <DashboardStatsCards
        totalEmployees={totalEmployees ?? 0}
        todayStats={todayStats}
        loading={loading}
      />

      <MonthlyAttendanceReport />
    </div>
  );
}