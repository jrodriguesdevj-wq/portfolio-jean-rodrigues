import {
  FiDatabase,
  FiRefreshCw,
  FiCode,
} from "react-icons/fi";

import "./ToolBadge.css";

function PowerBIIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="brand-svg"
      aria-hidden="true"
    >
      <rect x="3" y="12" width="3.2" height="8" rx="1" />
      <rect x="8.3" y="8" width="3.2" height="12" rx="1" />
      <rect x="13.6" y="4" width="3.2" height="16" rx="1" />
      <rect x="18.9" y="1.5" width="2.2" height="18.5" rx="1" />
    </svg>
  );
}

function ExcelIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="brand-svg"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="3"
        width="14"
        height="18"
        rx="2"
      />

      <path
        d="M7 8L11 16M11 8L7 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M16 6H21V18H16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="brand-svg python-svg"
      aria-hidden="true"
    >
      <path
        className="python-top"
        d="M12 2C7.3 2 7.6 4 7.6 4V7.2H12V8H5.8C5.8 8 3 7.7 3 12C3 16.3 5.4 16.1 5.4 16.1H7V13.8C7 13.8 6.9 11.4 9.4 11.4H13.8C13.8 11.4 16.2 11.4 16.2 9V4.5C16.2 4.5 16.6 2 12 2Z"
      />

      <circle
        cx="10"
        cy="4.8"
        r="1"
        fill="#ffffff"
      />

      <path
        className="python-bottom"
        d="M12 22C16.7 22 16.4 20 16.4 20V16.8H12V16H18.2C18.2 16 21 16.3 21 12C21 7.7 18.6 7.9 18.6 7.9H17V10.2C17 10.2 17.1 12.6 14.6 12.6H10.2C10.2 12.6 7.8 12.6 7.8 15V19.5C7.8 19.5 7.4 22 12 22Z"
      />

      <circle
        cx="14"
        cy="19.2"
        r="1"
        fill="#ffffff"
      />
    </svg>
  );
}

function ToolIcon({ name }) {
  if (name === "Power BI") {
    return <PowerBIIcon />;
  }

  if (name === "Excel") {
    return <ExcelIcon />;
  }

  if (name === "Python") {
    return <PythonIcon />;
  }

  if (name === "SQL") {
    return <FiDatabase />;
  }

  if (name === "Power Query") {
    return <FiRefreshCw />;
  }

  if (name === "DAX") {
    return <FiCode />;
  }

  if (name === "Pandas") {
    return <FiDatabase />;
  }

  return <FiCode />;
}

function ToolBadge({ name }) {
  const className = name
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <div
      className={`tool-chip tool-${className}`}
      title={name}
    >
      <div className="tool-chip-icon">
        <ToolIcon name={name} />
      </div>

      <span className="tool-chip-label">
        {name}
      </span>
    </div>
  );
}

export default ToolBadge;