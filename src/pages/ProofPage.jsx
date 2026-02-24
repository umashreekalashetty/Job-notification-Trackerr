function ProofPage() {
  return (
    <div className="proof-page">
      <div className="proof-container">
        <div className="proof-header">
          <h2>Proof of Work</h2>
          <p className="text-secondary">Development artifacts and checklist</p>
        </div>

        <div className="proof-content">
          <div className="checklist-section">
            <h3>Implementation Checklist</h3>
            <div className="checklist">
              <label className="checklist-item">
                <input type="checkbox" checked readOnly />
                <span>UI Built</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" checked readOnly />
                <span>Logic Working</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" checked readOnly />
                <span>Test Passed</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" readOnly />
                <span>Deployed</span>
              </label>
            </div>
          </div>

          <div className="artifacts-section">
            <h3>Features Implemented</h3>
            <ul className="artifacts-list">
              <li>Premium SaaS design system with off-white background (#F7F6F3)</li>
              <li>Deep red accent color (#8B0000) for primary actions</li>
              <li>Serif headings with clean sans-serif body text</li>
              <li>Consistent 8px spacing system (8, 16, 24, 40, 64px)</li>
              <li>60 realistic Indian tech jobs dataset</li>
              <li>Job cards with company, location, salary, and source</li>
              <li>Match scoring engine with 7 weighted criteria</li>
              <li>Preference-based job filtering</li>
              <li>Saved jobs with localStorage persistence</li>
              <li>Daily digest generation (top 10 jobs)</li>
              <li>Responsive navigation with mobile hamburger menu</li>
              <li>Modal-based job detail view</li>
              <li>Clipboard copy for digest sharing</li>
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .proof-page {
          padding: var(--space-4) var(--space-2);
        }

        .proof-container {
          max-width: 720px;
          margin: 0 auto;
        }

        .proof-header {
          margin-bottom: var(--space-4);
        }

        .proof-header h2 {
          margin-bottom: var(--space-1);
        }

        .proof-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .checklist-section,
        .artifacts-section {
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          padding: var(--space-3);
        }

        .checklist-section h3,
        .artifacts-section h3 {
          margin-bottom: var(--space-3);
          font-size: var(--text-xl);
        }

        .checklist {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .checklist-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          cursor: default;
        }

        .checklist-item input[type="checkbox"] {
          width: 20px;
          height: 20px;
          accent-color: var(--color-accent);
        }

        .artifacts-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .artifacts-list li {
          padding-left: var(--space-3);
          position: relative;
          color: var(--color-text-secondary);
        }

        .artifacts-list li::before {
          content: '—';
          position: absolute;
          left: 0;
          color: var(--color-accent);
        }
      `}</style>
    </div>
  );
}

export default ProofPage;
