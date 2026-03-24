
import { useState } from "react";
import "./App.css";

import Alert   from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import { useZurichClock } from "./hooks/Usezurichclock";
import { useAttendance }   from "./hooks/useAttendance";

import ClockDisplay          from "./components/ClockDisplay";
import ActionPanel from "./components/actionPanel";
import EmployeeSelector      from "./components/EmployeeSelector";
import AttendanceStatusCard  from "./components/AttendanceStatusCard";
import AttendanceHistoryTable from "./components/AttendanceHistoryTable";
import ToggleBtn from "./components/Togglebtn";

export default function App() {
  const { hm, ss, date } = useZurichClock();

  const {
    selectedEmployee,
    status,
    history,
    loadingInit,
    loadingAction,
    successMessage,
    errorMessage,
    selectEmployee,
    handleClockIn,
    handleClockOut,
    setSuccessMessage,
    setErrorMessage,
  } = useAttendance();

  const [showStatus,  setShowStatus]  = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  function handleSelectEmployee(emp) {
    setShowStatus(false);
    setShowHistory(false);
    selectEmployee(emp);
  }

  if (loadingInit) {
    return (
      <div className="loader-container">
        <div className="loader" />
        <span className="loader-text">טוען…</span>
      </div>
    );
  }

  return (
    <div className="app-wrapper">

      {/* ── Header ── */}
      <header className="app-header">
        <div className="logo-group">
          <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="17" stroke="#e8c547" strokeWidth="2"/>
            <circle cx="20" cy="20" r="2" fill="#e8c547"/>
            <line x1="20" y1="20" x2="20" y2="8"  stroke="#e8c547" strokeWidth="2" strokeLinecap="round"/>
            <line x1="20" y1="20" x2="28" y2="24" stroke="#e8c547" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <div>
            <div className="app-logo">Shift<span>Mark</span></div>
            <div className="logo-sub">מערכת נוכחות</div>
          </div>
        </div>
        <div className="header-time">
          <div className="header-time-digits">
            {hm}<span className="header-time-seconds">:{ss}</span>
          </div>
          <div className="tz">אירופה / ציריך</div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="app-main">

        {/* רשימת עובדים — עמודה צרה בצד ימין */}
        <div className="left-col">
          <ClockDisplay hm={hm} ss={ss} date={date} />
          <div className="panel">
            <div className="panel-label">בחר עובד</div>
            <EmployeeSelector
              onSelect={handleSelectEmployee}
              selectedEmployee={selectedEmployee}
            />
          </div>
        </div>

        {/* פעולות — עמודה רחבה בצד שמאל */}
        <div className="right-col">
          {!selectedEmployee ? (
            <div className="no-selection">
              <div className="icon">◎</div>
              <div className="msg">בחר עובד</div>
            </div>
          ) : (
            <>
              <ActionPanel
                employee={selectedEmployee}
                status={status}
                loading={loadingAction}
                onClockIn={handleClockIn}
                onClockOut={handleClockOut}
              />
              <div className="toggle-row">
                <ToggleBtn active={showStatus}  onClick={() => setShowStatus((p) => !p)}  label="סטטוס" />
                <ToggleBtn active={showHistory} onClick={() => setShowHistory((p) => !p)} label="היסטוריה" />
              </div>
              {showStatus  && <AttendanceStatusCard  status={status} />}
              {showHistory && <AttendanceHistoryTable history={history} />}
            </>
          )}
        </div>

      </main>

      {/* ── Toasts ── */}
      <Snackbar
        open={!!successMessage}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSuccessMessage("")}>
          {successMessage}
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!errorMessage}
        autoHideDuration={4000}
        onClose={() => setErrorMessage("")}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" variant="filled" onClose={() => setErrorMessage("")}>
          {errorMessage}
        </Alert>
      </Snackbar>

    </div>
  );
}