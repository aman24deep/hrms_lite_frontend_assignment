import api from "@/configs/API";

export const getTotalEmployees = async () => {
  try {
    const res = await api.get("/api/employees/stats/count");
    return res.data.total_employees;
  } catch (err) {
    console.error("Failed to get employee count", err);
    throw err;
  }
};

export const getTodayAttendanceStats = async () => {
  try {
    const res = await api.get("/api/attendance/today/present-count");
    return res.data;
  } catch (err) {
    console.error("Failed to get today stats", err);
    throw err;
  }
};

export const getMonthlyAttendanceReport = async (year, month) => {
  try {
    const res = await api.get(`/api/attendance/monthly-report/${year}/${month}`);
    return res.data;
  } catch (err) {
    console.error("Failed to get monthly report", err);
    throw err;
  }
};