import api from "@/configs/API";   

export const getAllEmployees = async () => {
  try {
    const response = await api.get("/api/employees/");
    return response.data;           
  } catch (error) {
    console.error("Failed to fetch employees:", error);
    throw error.response?.data || new Error("Failed to fetch employees");
  }
};

export const createEmployee = async (employeeData) => {
  try {
    const response = await api.post("/api/employees/", employeeData);
    return response.data;
  } catch (error) {
    if (error.response?.status === 422) {
      throw error.response.data;   
    }
    console.error("Failed to create employee:", error);
    throw error.response?.data || new Error("Failed to create employee");
  }
};


export const deleteEmployee = async (employeeId) => {
  try {
    const response = await api.delete(`/api/employees/${employeeId}`);
    return response.data;           // usually { message: "..." }
  } catch (error) {
    console.error("Failed to delete employee:", error);
    throw error.response?.data || new Error("Failed to delete employee");
  }
};

export const getEmployeeById = async (employeeId) => {
  try {
    const response = await api.get(`/api/employees/${employeeId}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch employee ${employeeId}:`, error);
    throw error.response?.data || new Error("Failed to load employee details");
  }
};