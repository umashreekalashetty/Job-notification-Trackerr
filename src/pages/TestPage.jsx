import { useState, useEffect } from 'react';

const TEST_STATUS_KEY = 'jobTrackerTestStatus';

const TEST_ITEMS = [
  {
    id: 1,
    label: 'Preferences persist after refresh',
    tooltip: 'Go to Settings, save preferences, refresh page, verify they load correctly'
  },
  {
    id: 2,
    label: 'Match score calculates correctly',
    tooltip: 'Set preferences, go to Dashboard, verify match scores appear and make sense'
  },
  {
    id: 3,
    label: '"Show only matches" toggle works',
    tooltip: 'Enable toggle on Dashboard, verify only jobs above threshold are shown'
  },
  {
    id: 4,
    label: 'Save job persists after refresh',
    tooltip: 'Save a job, refresh page, verify it appears in Saved page'
  },
  {
    id: 5,
    label: 'Apply opens in new tab',
    tooltip: 'Click Apply button on any job card, verify it opens in new tab'
  },
  {
    id: 6,
    label: 'Status update persists after refresh',
    tooltip: 'Change job status, refresh page, verify status is preserved'
  },
  {
    id: 7,
    label: 'Status filter works correctly',
    tooltip: 'Use Status filter on Dashboard, verify only matching jobs appear'
  },
  {
    id: 8,
    label: 'Digest generates top 10 by score',
    tooltip: 'Go to Digest, generate digest, verify top 10 jobs are shown sorted by match score'
  },
  {
    id: 9,
    label: 'Digest persists for the day',
    tooltip: 'Generate digest, refresh page, verify same digest loads without regenerating'
  },
  {
    id: 10,
    label: 'No console errors on main pages',
    tooltip: 'Open browser console, navigate through all pages, verify no errors'
  }
];

function TestPage() {
  const [checkedItems, setCheckedItems] = useState({});
  const [showTooltip, setShowTooltip] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(TEST_STATUS_KEY);
    if (stored) {
      try {
        setCheckedItems(JSON.parse(stored));
      } catch (e) {
        setCheckedItems({});
      }
    }
  }, []);

  const handleCheck = (id) => {
    const newChecked = {
      ...checkedItems,
      [id]: !checkedItems[id]
    };
    setCheckedItems(newChecked);
    localStorage.setItem(TEST_STATUS_KEY, JSON.stringify(newChecked));
  };

  const handleReset = () => {
    setCheckedItems({});
    localStorage.removeItem(TEST_STATUS_KEY);
  };

  const passedCount = Object.values(checkedItems).filter(Boolean).length;
  const allPassed = passedCount === TEST_ITEMS.length;

  return (
    <div className="test-page">
      <div className="test-container">
        <div className="test-header">
          <h2>Test Checklist</h2>
          <p className="text-secondary">Verify all functionality before shipping</p>
        </div>

        <div className="test-summary">
          <div className="test-score">
            <span className="test-score-label">Tests Passed:</span>
            <span className="test-score-value">{passedCount} / {TEST_ITEMS.length}</span>
          </div>
          {!allPassed && (
            <div className="test-warning">
              Resolve all issues before shipping.
            </div>
          )}
          {allPassed && (
            <div className="test-success">
              All tests passed! Ready to ship.
            </div>
          )}
        </div>

        <div className="test-checklist">
          {TEST_ITEMS.map((item) => (
            <div key={item.id} className="test-item">
              <label className="test-checkbox-wrapper">
                <input
                  type="checkbox"
                  checked={!!checkedItems[item.id]}
                  onChange={() => handleCheck(item.id)}
                />
                <span className="test-item-label">{item.label}</span>
              </label>
              <button
                className="test-tooltip-btn"
                onMouseEnter={() => setShowTooltip(item.id)}
                onMouseLeave={() => setShowTooltip(null)}
                onClick={() => setShowTooltip(showTooltip === item.id ? null : item.id)}
              >
                ?
                {showTooltip === item.id && (
                  <div className="test-tooltip">
                    <strong>How to test:</strong>
                    <p>{item.tooltip}</p>
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="test-actions">
          <button className="btn btn-secondary" onClick={handleReset}>
            Reset Test Status
          </button>
        </div>
      </div>

      <style>{`
        .test-page {
          padding: var(--space-4) var(--space-2);
        }

        .test-container {
          max-width: 720px;
          margin: 0 auto;
        }

        .test-header {
          margin-bottom: var(--space-4);
        }

        .test-header h2 {
          margin-bottom: var(--space-1);
        }

        .test-summary {
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          padding: var(--space-3);
          margin-bottom: var(--space-3);
        }

        .test-score {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          margin-bottom: var(--space-2);
        }

        .test-score-label {
          font-size: var(--text-lg);
          font-weight: 500;
          color: var(--color-text-primary);
        }

        .test-score-value {
          font-size: var(--text-xl);
          font-weight: 600;
          color: var(--color-accent);
        }

        .test-warning {
          padding: var(--space-2);
          background-color: rgba(184, 134, 11, 0.1);
          border: 1px solid rgba(184, 134, 11, 0.2);
          border-radius: var(--border-radius);
          color: var(--color-warning);
          font-size: var(--text-sm);
        }

        .test-success {
          padding: var(--space-2);
          background-color: rgba(74, 124, 89, 0.1);
          border: 1px solid rgba(74, 124, 89, 0.2);
          border-radius: var(--border-radius);
          color: var(--color-success);
          font-size: var(--text-sm);
        }

        .test-checklist {
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          padding: var(--space-3);
          margin-bottom: var(--space-3);
        }

        .test-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-2) 0;
          border-bottom: 1px solid var(--color-border-subtle);
        }

        .test-item:last-child {
          border-bottom: none;
        }

        .test-checkbox-wrapper {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          cursor: pointer;
          flex: 1;
        }

        .test-checkbox-wrapper input[type="checkbox"] {
          width: 20px;
          height: 20px;
          accent-color: var(--color-accent);
          cursor: pointer;
          flex-shrink: 0;
        }

        .test-item-label {
          font-size: var(--text-base);
          color: var(--color-text-primary);
        }

        .test-tooltip-btn {
          position: relative;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 1px solid var(--color-border);
          background-color: var(--color-background-white);
          color: var(--color-text-muted);
          font-size: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }

        .test-tooltip-btn:hover {
          border-color: var(--color-text-secondary);
          color: var(--color-text-secondary);
        }

        .test-tooltip {
          position: absolute;
          bottom: 100%;
          right: 0;
          margin-bottom: 8px;
          width: 280px;
          padding: var(--space-2);
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          z-index: 100;
          text-align: left;
        }

        .test-tooltip strong {
          display: block;
          margin-bottom: 4px;
          color: var(--color-text-primary);
          font-size: var(--text-sm);
        }

        .test-tooltip p {
          color: var(--color-text-secondary);
          font-size: var(--text-sm);
          line-height: 1.5;
        }

        .test-actions {
          display: flex;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .test-tooltip {
            width: 220px;
            right: -10px;
          }
        }
      `}</style>
    </div>
  );
}

export default TestPage;
export { TEST_STATUS_KEY, TEST_ITEMS };
