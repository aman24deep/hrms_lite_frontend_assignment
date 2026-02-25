import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, UserX } from "lucide-react";

export function DashboardStatsCards({ totalEmployees, todayStats, loading }) {
  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <CardDescription><div className="h-4 w-32 bg-muted animate-pulse rounded" /></CardDescription>
              <CardTitle><div className="h-8 w-20 bg-muted animate-pulse rounded mt-2" /></CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-10 w-10 bg-muted animate-pulse rounded-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
          <Users className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{totalEmployees}</div>
          <p className="text-xs text-muted-foreground mt-1">All registered employees</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Present Today</CardTitle>
          <UserCheck className="h-5 w-5 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-600">
            {todayStats?.present_count ?? 0}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {todayStats?.date || new Date().toLocaleDateString()}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Absent Today</CardTitle>
          <UserX className="h-5 w-5 text-red-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-red-600">
            {todayStats?.absent_count ?? 0}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Out of {todayStats?.total_employees ?? totalEmployees} employees
          </p>
        </CardContent>
      </Card>
    </div>
  );
}