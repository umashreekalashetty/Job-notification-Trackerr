import { useState, useRef, useEffect } from 'react';
import { showToast } from './Toast';

const STATUS_OPTIONS = [
  { value: 'Not Applied', label: 'Not Applied', color: 'neutral' },
  { value: 'Applied', label: 'Applied', color: 'blue' },
  { value: 'Rejected', label: 'Rejected', color: 'red' },
  { value: 'Selected', label: 'Selected', color: 'green' }
];

const STATUS_KEY = 'jobTrackerStatus';
const STATUS_HISTORY_KEY = 'jobTrackerStatusHistory';

function StatusSelector({ jobId, jobTitle, company, onStatusChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState('Not Applied');
  const menuRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem(STATUS_KEY);
    if (stored) {
      const statuses = JSON.parse(stored);
      if (statuses[jobId]) {
        setCurrentStatus(statuses[jobId]);
      }
    }
  }, [jobId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleStatusChange = (newStatus) => {
    if (newStatus === currentStatus) {
      setIsOpen(false);
      return;
    }

    // Update status in localStorage
    const stored = localStorage.getItem(STATUS_KEY);
    const statuses = stored ? JSON.parse(stored) : {};
    statuses[jobId] = newStatus;
    localStorage.setItem(STATUS_KEY, JSON.stringify(statuses));

    // Add to history
    const historyStored = localStorage.getItem(STATUS_HISTORY_KEY);
    const history = historyStored ? JSON.parse(historyStored) : [];
    history.unshift({
      jobId,
      jobTitle,
      company,
      status: newStatus,
      date: new Date().toISOString()
    });
    // Keep only last 50 updates
    if (history.length > 50) {
      history.pop();
    }
    localStorage.setItem(STATUS_HISTORY_KEY, JSON.stringify(history));

    setCurrentStatus(newStatus);
    setIsOpen(false);

    // Show toast for status changes (except Not Applied)
    if (newStatus !== 'Not Applied') {
      showToast(`Status updated: ${newStatus}`, 'success');
    }

    if (onStatusChange) {
      onStatusChange(jobId, newStatus);
    }
  };

  const currentOption = STATUS_OPTIONS.find(opt => opt.value === currentStatus) || STATUS_OPTIONS[0];

  return (
    <div className="status-selector" ref={menuRef}>
      <button
        className={`status-button ${currentOption.color}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`status-dot ${currentOption.color}`}></span>
        {currentOption.label}
        <span style={{ marginLeft: '4px', fontSize: '10px' }}>▼</span>
      </button>

      {isOpen && (
        <div className="status-menu">
          {STATUS_OPTIONS.map(option => (
            <div
              key={option.value}
              className="status-option"
              onClick={() => handleStatusChange(option.value)}
            >
              <span className={`status-dot ${option.color}`}></span>
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StatusSelector;
export { STATUS_OPTIONS, STATUS_KEY, STATUS_HISTORY_KEY };
