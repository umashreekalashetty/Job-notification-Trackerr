import { useState, useEffect } from 'react';
import { TEST_STATUS_KEY, TEST_ITEMS } from './TestPage';

function ShipPage() {
  const [allTestsPassed, setAllTestsPassed] = useState(false);
  const [passedCount, setPassedCount] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem(TEST_STATUS_KEY);
    if (stored) {
      try {
        const checkedItems = JSON.parse(stored);
        const count = Object.values(checkedItems).filter(Boolean).length;
        setPassedCount(count);
        setAllTestsPassed(count === TEST_ITEMS.length);
      } catch (e) {
        setAllTestsPassed(false);
        setPassedCount(0);
      }
    } else {
      setAllTestsPassed(false);
      setPassedCount(0);
    }
  }, []);

  if (!allTestsPassed) {
    return (
      <div className="ship-page locked">
        <div className="ship-container">
          <div className="ship-lock-icon">🔒</div>
          <h2>Shipping Locked</h2>
          <p className="ship-message">
            Complete all tests before shipping.
          </p>
          <div className="ship-progress">
            <span className="ship-progress-label">Progress:</span>
            <span className="ship-progress-value">{passedCount} / {TEST_ITEMS.length} tests passed</span>
          </div>
          <a href="/jt/07-test" className="btn btn-primary">
            Go to Test Checklist
          </a>
        </div>

        <style>{`
          .ship-page {
            min-height: calc(100vh - 64px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: var(--space-3);
          }

          .ship-container {
            text-align: center;
            max-width: 480px;
            padding: var(--space-5);
            background-color: var(--color-background-white);
            border: 1px solid var(--color-border);
            border-radius: var(--border-radius);
          }

          .ship-lock-icon {
            font-size: 48px;
            margin-bottom: var(--space-3);
            opacity: 0.5;
          }

          .ship-container h2 {
            margin-bottom: var(--space-2);
            color: var(--color-text-primary);
          }

          .ship-message {
            color: var(--color-text-secondary);
            margin-bottom: var(--space-3);
            font-size: var(--text-lg);
          }

          .ship-progress {
            margin-bottom: var(--space-4);
            padding: var(--space-2);
            background-color: var(--color-border-subtle);
            border-radius: var(--border-radius);
          }

          .ship-progress-label {
            color: var(--color-text-secondary);
            margin-right: var(--space-1);
          }

          .ship-progress-value {
            font-weight: 600;
            color: var(--color-accent);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="ship-page unlocked">
      <div className="ship-container">
        <div className="ship-success-icon">✓</div>
        <h2>Ready to Ship</h2>
        <p className="ship-message">
          All tests passed. The application is ready for deployment.
        </p>
        <div className="ship-checklist">
          <h3>Pre-Deployment Checklist</h3>
          <ul>
            <li>✓ All 10 tests passed</li>
            <li>✓ No console errors</li>
            <li>✓ Design system consistent</li>
            <li>✓ localStorage persistence verified</li>
          </ul>
        </div>
        <div className="ship-actions">
          <button className="btn btn-primary" onClick={() => alert('Deploy functionality would be implemented here')}>
            Deploy Application
          </button>
          <a href="/jt/07-test" className="btn btn-secondary">
            Review Tests
          </a>
        </div>
      </div>

      <style>{`
        .ship-page {
          min-height: calc(100vh - 64px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-3);
        }

        .ship-container {
          text-align: center;
          max-width: 560px;
          padding: var(--space-5);
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
        }

        .ship-success-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto var(--space-3);
          background-color: var(--color-success);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          font-weight: 600;
        }

        .ship-container h2 {
          margin-bottom: var(--space-2);
          color: var(--color-text-primary);
        }

        .ship-message {
          color: var(--color-text-secondary);
          margin-bottom: var(--space-4);
          font-size: var(--text-lg);
        }

        .ship-checklist {
          text-align: left;
          margin-bottom: var(--space-4);
          padding: var(--space-3);
          background-color: var(--color-border-subtle);
          border-radius: var(--border-radius);
        }

        .ship-checklist h3 {
          margin-bottom: var(--space-2);
          font-size: var(--text-lg);
        }

        .ship-checklist ul {
          list-style: none;
          padding: 0;
        }

        .ship-checklist li {
          padding: var(--space-1) 0;
          color: var(--color-text-secondary);
          border-bottom: 1px solid var(--color-border);
        }

        .ship-checklist li:last-child {
          border-bottom: none;
        }

        .ship-actions {
          display: flex;
          gap: var(--space-2);
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .ship-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}

export default ShipPage;
