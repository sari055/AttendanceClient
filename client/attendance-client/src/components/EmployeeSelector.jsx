import { useState } from "react";
import PropTypes from "prop-types";

/**
 * Employee enters their number → fetches and selects them.
 */
export default function EmployeeSelector({ onSelect, selectedEmployee }) {
  const [input,   setInput]   = useState("");
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    if (!input.trim()) return;

    setError("");
    setLoading(true);

    try {
      const { getEmployee } = await import("../services/employeeService");
      const emp = await getEmployee(input.trim());
      onSelect(emp);
      setInput("");
      
    } catch (e) {
  if (e.message.includes("not active")) {
    setError("העובד לא פעיל");
  } else if (e.message.includes("not found")) {
    setError("עובד לא קים");
  } else {
    setError("שגיאה כללית");
  }
} finally {
  setLoading(false);
}

  }

  return (
    <div className="employee-input-wrap">
      
      <form onSubmit={handleSearch} className="employee-input-row">
        <input
          className="employee-search"
          type="text"
          placeholder="הכנס מספר עובד..."
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(""); }}
          disabled={loading}
        />
        <button
          type="submit"
          className="employee-search-btn"
          disabled={loading || !input.trim()}
        >
          {loading ? "..." : "אישור"}
        </button>
      </form>

      {error && <div className="employee-error">{error}</div>}

      {selectedEmployee && (
        <div className="employee-item selected" style={{ marginTop: 12 }}>
          <div>
            <div className="emp-name">{selectedEmployee.fullName}</div>
            <div className="emp-id">#{selectedEmployee.employeeNumber}</div>
          </div>
          <span className="emp-badge in">נבחר</span>
        </div>
      )}
    </div>
  );
}

EmployeeSelector.propTypes = {
  onSelect:         PropTypes.func.isRequired,
  selectedEmployee: PropTypes.shape({
    fullName:       PropTypes.string,
    employeeNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
};