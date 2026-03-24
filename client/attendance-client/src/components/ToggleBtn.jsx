import PropTypes from "prop-types";

/**
 * Toggle button for showing/hiding Status and History panels.
 * Styling via CSS class `.toggle-btn` + `.toggle-btn.active`.
 */
export default function ToggleBtn({ active, onClick, label }) {
  return (
    <button
      className={`toggle-btn ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="toggle-btn-arrow">{active ? "▲" : "▼"}</span>
      <span>{label}</span>
    </button>
  );
}

ToggleBtn.propTypes = {
  active:  PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  label:   PropTypes.string.isRequired,
};