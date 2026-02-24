import { useState, useEffect, useCallback } from 'react';

// Global toast state
let listeners = [];
let toasts = [];

const notifyListeners = () => {
  listeners.forEach(listener => listener(toasts));
};

export const showToast = (message, type = 'info') => {
  const id = Date.now();
  const newToast = { id, message, type };
  toasts = [...toasts, newToast];
  notifyListeners();
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    removeToast(id);
  }, 3000);
};

const removeToast = (id) => {
  const toastElement = document.getElementById(`toast-${id}`);
  if (toastElement) {
    toastElement.classList.add('toast-exit');
    setTimeout(() => {
      toasts = toasts.filter(t => t.id !== id);
      notifyListeners();
    }, 200);
  } else {
    toasts = toasts.filter(t => t.id !== id);
    notifyListeners();
  }
};

function Toast() {
  const [currentToasts, setCurrentToasts] = useState([]);

  useEffect(() => {
    const listener = (newToasts) => {
      setCurrentToasts([...newToasts]);
    };
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'info':
      default:
        return 'ℹ';
    }
  };

  if (currentToasts.length === 0) return null;

  return (
    <div className="toast-container">
      {currentToasts.map(toast => (
        <div 
          key={toast.id} 
          id={`toast-${toast.id}`}
          className="toast"
        >
          <span className={`toast-icon ${toast.type}`}>
            {getIcon(toast.type)}
          </span>
          <span className="toast-message">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}

export default Toast;
