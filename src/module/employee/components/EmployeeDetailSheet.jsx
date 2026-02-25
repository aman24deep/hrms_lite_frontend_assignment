import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Calendar, Mail, User, Building } from "lucide-react";
import { useEffect, useState } from "react";
import { getEmployeeById } from "../services/employeeService";

export function EmployeeDetailSheet({
  open,
  onOpenChange,
  employeeId,
}) {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open || !employeeId) {
      setEmployee(null);
      setError(null);
      return;
    }

    const fetchEmployee = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getEmployeeById(employeeId);
        setEmployee(data);
      } catch (err) {
        setError(err.message || "Failed to load employee details");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [open, employeeId]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-xl">
            {loading ? <Skeleton className="h-8 w-48" /> : "Employee Details"}
          </SheetTitle>
        </SheetHeader>

        {loading ? (
          <div className="space-y-6 px-4">
            <div className="space-y-4">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-5 w-1/2" />
            </div>
            <Skeleton className="h-6 w-40" />
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-5 w-5 rounded-full" />
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-24" />
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-10 text-destructive px-4">
            <p>{error}</p>
            <p className="text-sm mt-2 text-muted-foreground">Please try again later.</p>
          </div>
        ) : employee ? (
          <div className="space-y-6 px-4">
            {/* Basic Info */}
            <div className="space-y-4 rounded-lg border p-5 bg-muted/30">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Employee ID</p>
                  <p className="font-medium">{employee.employee_id}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{employee.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Building className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-medium">{employee.department}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Present Days</p>
                  <Badge variant="outline" className="mt-1 text-base font-semibold">
                    {employee.total_present_days}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Attendance Records */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Attendance Records</h3>

              {employee.attendance_records?.length > 0 ? (
                <div className="rounded-md border">
                  <div className="bg-muted px-4 py-2 text-sm font-medium flex flex-row justify-between">
                    <div>Date</div>
                    <div>Status</div>
                  </div>
                  <div className="divide-y">
                    {employee.attendance_records.map((record) => (
                      <div
                        key={record.id}
                        className="px-4 py-3 flex flex-row justify-between text-sm items-center"
                      >
                        <div>{record.date}</div>
                        <div>
                          <Badge
                            variant={record.status === "Present" ? "default" : "destructive"}
                          >
                            {record.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No attendance records found.
                </div>
              )}
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}