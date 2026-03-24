import { useState, useCallback } from "react";
import {
  getAttendanceStatus,
  getAttendanceHistory,
  clockIn,
  clockOut,
} from "../services/attendanceService";

export function useAttendance() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [status, setStatus] = useState(null);
  const [history, setHistory] = useState([]);
  const [loadingEmployeeData, setLoadingEmployeeData] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const refreshEmployeeData = useCallback(async (id) => {
    if (!id) {
      setStatus(null);
      setHistory([]);
      return;
    }

    try {
      setLoadingEmployeeData(true);
      setErrorMessage("");

      const [statusData, historyData] = await Promise.all([
        getAttendanceStatus(id),
        getAttendanceHistory(id),
      ]);

      setStatus(statusData);
      setHistory(historyData);
    } catch (e) {
      setErrorMessage(e.message);
    } finally {
      setLoadingEmployeeData(false);
    }
  }, []);

  async function selectEmployee(emp) {
    if (!emp?.id) {
      setSelectedEmployee(null);
      setStatus(null);
      setHistory([]);
      return;
    }

    setErrorMessage("");
    setSelectedEmployee(emp);
    await refreshEmployeeData(emp.id);
  }

  async function handleClockAction(action) {
    if (!selectedEmployee?.id) return;

    try {
      setLoadingAction(true);
      setErrorMessage("");
      setSuccessMessage("");

      if (action === "in") {
        await clockIn(Number(selectedEmployee.id));
        setSuccessMessage("כניסה נרשמה בהצלחה.");
      } else {
        await clockOut(Number(selectedEmployee.id));
        setSuccessMessage("יציאה נרשמה בהצלחה.");
      }

      await refreshEmployeeData(selectedEmployee.id);
    } catch (e) {
      setErrorMessage(e.message);
    } finally {
      setLoadingAction(false);
    }
  }

  return {
    selectedEmployee,
    status,
    history,
    loadingEmployeeData,
    loadingAction,
    successMessage,
    errorMessage,
    selectEmployee,
    handleClockIn: () => handleClockAction("in"),
    handleClockOut: () => handleClockAction("out"),
    clearSuccessMessage: () => setSuccessMessage(""),
    clearErrorMessage: () => setErrorMessage(""),
  };
}