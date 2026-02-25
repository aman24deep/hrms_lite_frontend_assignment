// employee/pages/employee.jsx
"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

import { getAllEmployees, createEmployee, deleteEmployee } from "../services/employeeService";
import { CreateEmployeeDialog } from "../components/CreateEmployeeDialog";
import { EmployeeDataTable } from "../components/EmployeeDataTable";
import { DEPARTMENTS } from "@/constants/Department";
import { EmployeeDetailSheet } from "../components/EmployeeDetailSheet";


export default function EmployeePage() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [deleteEmployeeId, setDeleteEmployeeId] = useState(null);

  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  // Fetch employees
  const fetchEmployees = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getAllEmployees();
      setEmployees(data ?? []);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
      toast.error("Failed to load employees. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);


  const departmentOptions = DEPARTMENTS;

  const filteredEmployees = useMemo(() => {
    const searchLower = searchTerm.toLowerCase().trim();

    return employees.filter((emp) => {
      const matchesSearch =
        !searchLower ||
        emp.employee_id?.toLowerCase().includes(searchLower) ||
        emp.full_name?.toLowerCase().includes(searchLower) ||
        emp.email?.toLowerCase().includes(searchLower) ||
        emp.department?.toLowerCase().includes(searchLower);

      const matchesDepartment =
        selectedDepartment === "All" || emp.department === selectedDepartment;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, searchTerm, selectedDepartment]);

  // Create employee handler
  const handleCreateEmployee = useCallback(
    async (employeeData) => {
      try {
        await createEmployee(employeeData);
        await fetchEmployees();
        toast.success("Employee created successfully.");
        setIsCreateDialogOpen(false);
      } catch (error) {
        console.error("Create failed:", error);

        const errMsg =
          error?.response?.data?.detail?.[0]?.msg ||
          error?.response?.data?.employee_id?.[0] ||
          error?.response?.data?.email?.[0] ||
          error?.message ||
          "Failed to create employee. Please check the fields.";

        toast.error(errMsg);
      }
    },
    [fetchEmployees]
  );

  // Delete employee handler
  const handleDeleteEmployee = useCallback(async () => {
    if (!deleteEmployeeId) return;

    try {
      await deleteEmployee(deleteEmployeeId);
      await fetchEmployees();
      toast.success("Employee deleted successfully.");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete employee.");
    } finally {
      setDeleteEmployeeId(null);
    }
  }, [deleteEmployeeId, fetchEmployees]);

  return (
    <div className="container mx-auto pr-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
          <p className="text-muted-foreground mt-1">
            Manage your organization&apos;s employees
          </p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          + New Employee
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Input
          placeholder="Search by ID, name, email or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />

        <Select
          value={selectedDepartment}
          onValueChange={setSelectedDepartment}
        >
          <SelectTrigger className="w-full sm:w-[220px]">
            <SelectValue placeholder="Filter by department" />
          </SelectTrigger>
          <SelectContent>
            {departmentOptions.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="text-sm text-muted-foreground self-center ml-auto hidden sm:block">
          {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>

      {/* Main content – skeleton or table */}
      {isLoading ? (
        <div className="space-y-4">
          {/* Header row skeleton */}
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-8 w-32" />
          </div>

          {/* Table skeleton */}
          <div className="rounded-md border">
            <div className="overflow-hidden">
              {/* Table header */}
              <div className="bg-muted/50 px-4 py-3">
                <div className="flex items-center gap-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-4 w-24 flex-1" />
                  ))}
                </div>
              </div>

              {/* Rows */}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border-t px-4 py-4"
                >
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-40 flex-1" />
                  <Skeleton className="h-5 w-56 flex-1" />
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-8 w-20 rounded" />
                </div>
              ))}
            </div>
          </div>

          {/* Pagination skeleton */}
          <div className="flex items-center justify-end gap-2 pt-4">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-9 w-24" />
          </div>
        </div>
      ) : (
        <EmployeeDataTable
          data={filteredEmployees}
          onView={setSelectedEmployeeId}
          onDelete={setDeleteEmployeeId}
        />
      )}

      <EmployeeDetailSheet
        open={!!selectedEmployeeId}
        onOpenChange={(open) => {
          if (!open) setSelectedEmployeeId(null);
        }}
        employeeId={selectedEmployeeId}
      />

      {/* Dialogs */}
      <CreateEmployeeDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onCreate={handleCreateEmployee}
      />

      <AlertDialog
        open={!!deleteEmployeeId}
        onOpenChange={(open) => !open && setDeleteEmployeeId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              employee and remove their associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteEmployee}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete Employee
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}