// attendance/pages/Attendance.jsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  markAttendance,
  getAllAttendance,
  deleteAttendance,
  getTodayPresentCount,
} from "../services/attendanceService";
import { getAllEmployees } from "../../employee/services/employeeService";

import { AttendanceMarkDialog } from "../components/AttendanceMarkDialog";
import { AttendanceDataTable } from "../components/AttendanceDataTable";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Helper: get first and last day of a month
const getMonthRange = (year, month) => {
  const y = Number(year);
  const m = Number(month) - 1; // JS Date months are 0-based
  const start = new Date(y, m, 1).toISOString().split("T")[0];
  const end = new Date(y, m + 1, 0).toISOString().split("T")[0];
  return { start_date: start, end_date: end };
};

export default function AttendancePage() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 1–12

  const [records, setRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [todayStats, setTodayStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [markDialogOpen, setMarkDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Month & Year filter state
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);

  const years = Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [attendanceData, todayData, employeesData] = await Promise.all([
        getAllAttendance(
          getMonthRange(selectedYear, selectedMonth)
        ),
        getTodayPresentCount(),
        getAllEmployees(),
      ]);

      setRecords(attendanceData || []);
      setTodayStats(todayData);
      setEmployees(employeesData || []);
    } catch (err) {
      console.error("Failed to load data:", err);
      toast.error("Failed to load attendance data");
    } finally {
      setLoading(false);
    }
  }, [selectedYear, selectedMonth]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleMarkAttendance = async (formData) => {
    try {
      await markAttendance(formData);
      toast.success("Attendance marked successfully");
      setMarkDialogOpen(false);
      loadData(); // refresh list
    } catch (err) {
      const errorMessage =
        err?.detail?.[0]?.msg ||
        err?.employee_id?.[0] ||
        err?.date?.[0] ||
        err?.status?.[0] ||
        "Failed to mark attendance. Please check the fields.";
      toast.error(errorMessage);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteAttendance(deleteId);
      toast.success("Attendance record deleted");
      loadData();
    } catch (err) {
        console.error(err)
      toast.error("Failed to delete record");
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="container mx-auto lg:pr-4">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
          <p className="text-muted-foreground mt-1">
            Manage daily attendance records
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={selectedMonth.toString()}
            onValueChange={(v) => setSelectedMonth(Number(v))}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent>
              {months.map((name, idx) => (
                <SelectItem key={name} value={(idx + 1).toString()}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedYear.toString()}
            onValueChange={(v) => setSelectedYear(Number(v))}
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

          <Button onClick={() => setMarkDialogOpen(true)}>
            Mark Attendance
          </Button>
        </div>
      </div>

      {/* Today's Summary – always current day, not filtered */}
      {todayStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="border rounded-lg p-6 bg-card">
            <p className="text-sm text-muted-foreground">Today</p>
            <p className="text-2xl font-bold">{todayStats.date}</p>
          </div>
          <div className="border rounded-lg p-6 bg-card">
            <p className="text-sm text-muted-foreground">Present</p>
            <p className="text-3xl font-bold text-green-600">
              {todayStats.present_count}
            </p>
          </div>
          <div className="border rounded-lg p-6 bg-card">
            <p className="text-sm text-muted-foreground">Absent</p>
            <p className="text-3xl font-bold text-red-600">
              {todayStats.absent_count}
            </p>
          </div>
        </div>
      )}

      {/* Table or Skeleton */}
      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-10 w-full max-w-xs" />
          <div className="rounded-md border">
            <div className="h-12 bg-muted/50" />
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="h-16 border-t px-4 flex items-center gap-6"
                >
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-6 w-28" />
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-8 w-8 rounded-full" />
                </div>
              ))}
          </div>
        </div>
      ) : (
        <AttendanceDataTable data={records} onDelete={setDeleteId} />
      )}

      {/* Mark Attendance Dialog */}
      <AttendanceMarkDialog
        open={markDialogOpen}
        onOpenChange={setMarkDialogOpen}
        onSubmit={handleMarkAttendance}
        employees={employees}
      />

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Attendance Record?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}