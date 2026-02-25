import api from "@/configs/API";

export const markAttendance = async (data) => {
  try {
    const res = await api.post("/api/attendance/", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to mark attendance");
  }
};

export const getAllAttendance = async (params = {}) => {
  try {
    const res = await api.get("/api/attendance/", { params });
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to fetch attendance records");
  }
};

export const getEmployeeAttendance = async (employeeId) => {
  try {
    const res = await api.get(`/api/attendance/${employeeId}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to fetch employee attendance");
  }
};

export const deleteAttendance = async (attendanceId) => {
  try {
    const res = await api.delete(`/api/attendance/${attendanceId}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to delete attendance record");
  }
};

export const getAttendanceByDate = async (date) => {
  try {
    const res = await api.get(`/api/attendance/date/${date}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to fetch attendance for date");
  }
};

export const getTodayPresentCount = async () => {
  try {
    const res = await api.get("/api/attendance/today/present-count");
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to fetch today's count");
  }
};


export const getMonthlyReport = async (year, month) => {
  try {
    const res = await api.get(`/api/attendance/monthly-report/${year}/${month}`);
    return res.data;
  } catch (err) {
    throw err.response?.data || new Error("Failed to fetch monthly report");
  }
};