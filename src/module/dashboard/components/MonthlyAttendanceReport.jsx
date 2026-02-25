import { useState, useEffect } from "react";
import { getMonth, getYear } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { getMonthlyAttendanceReport } from "../services/dashboardService";

export function MonthlyAttendanceReport() {
  const currentDate = new Date();
  const [year, setYear] = useState(getYear(currentDate));
  const [month, setMonth] = useState(getMonth(currentDate) + 1); // 1-12
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      try {
        const data = await getMonthlyAttendanceReport(year, month);
        setReport(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [year, month]);

  const years = Array.from({ length: 10 }, (_, i) => getYear(currentDate) - 5 + i);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return (
    <Card className="col-span-2 lg:col-span-3">
      <CardHeader className="flex flex-col lg:flex-row  lg:items-center justify-between">
        <div>
          <CardTitle>Monthly Attendance Report</CardTitle>
          <CardDescription>
            Overview of attendance for selected month
          </CardDescription>
        </div>

        <div className="flex items-center gap-3">
          <Select
            value={year.toString()}
            onValueChange={(v) => setYear(Number(v))}
          >
            <SelectTrigger className="w-[110px]">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={month.toString()}
            onValueChange={(v) => setMonth(Number(v))}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent>
              {months.map((m, idx) => (
                <SelectItem key={m} value={(idx + 1).toString()}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-48" />
            <div className="rounded-md border">
              <div className="h-12 bg-muted/50" />
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-14 border-t px-4 flex items-center gap-6">
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-20" />
                </div>
              ))}
            </div>
          </div>
        ) : report?.report?.length > 0 ? (
          <div className="rounded-md border overflow-hidden">
            <div className="bg-muted px-4 py-3 text-sm font-medium grid grid-cols-5 gap-4">
              <div>Employee</div>
              <div>ID</div>
              <div>Total Days</div>
              <div>Present</div>
              <div>Absent</div>
            </div>
            <div className="divide-y">
              {report.report.map((item, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 grid grid-cols-5 gap-4 text-sm items-center hover:bg-muted/50 transition-colors"
                >
                  <div className="font-medium">{item.employee_name || "—"}</div>
                  <div>{item.employee_id}</div>
                  <div>{item.total_working_days || item.total_days || "—"}</div>
                  <div className="text-green-600 font-medium">{item.present_days || 0}</div>
                  <div className="text-red-600 font-medium">{item.absent_days || 0}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No attendance data available for {months[month - 1]} {year}
          </div>
        )}
      </CardContent>
    </Card>
  );
}