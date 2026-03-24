

import { apiRequest } from "./api";

function postAttendanceAction(endpoint, employeeId) {
  return apiRequest(endpoint, {
    method: "POST",
    body: JSON.stringify({ employeeId }),
  });
}

export function getAttendanceStatus(employeeId) {
  return apiRequest(`/attendance/status/${employeeId}`);
}

export function getAttendanceHistory(employeeId) {
  return apiRequest(`/attendance/history/${employeeId}`);
}

export function clockIn(employeeId) {
  return postAttendanceAction("/attendance/clock-in", employeeId);
}

export function clockOut(employeeId) {
  return postAttendanceAction("/attendance/clock-out", employeeId);
}

