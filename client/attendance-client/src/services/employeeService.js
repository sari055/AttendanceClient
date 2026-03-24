import { apiRequest } from "./api";

export function getEmployee(employeeNumber) {
  return apiRequest(`/employees/${employeeNumber}`);
}