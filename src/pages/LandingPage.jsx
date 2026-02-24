import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="landing-headline">Stop Missing The Right Jobs.</h1>
        <p className="landing-subtext">
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        <button 
          className="btn btn-primary landing-cta"
          onClick={() => navigate('/settings')}
        >
          Start Tracking
        </button>
      </div>

      <style>{`
        .landing-page {
          min-height: calc(100vh - 64px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-3);
        }

        .landing-content {
          text-align: center;
          max-width: var(--max-width-text);
        }

        .landing-headline {
          font-size: var(--text-4xl);
          margin-bottom: var(--space-3);
          color: var(--color-text-primary);
        }

        .landing-subtext {
          font-size: var(--text-lg);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-4);
          line-height: 1.6;
        }

        .landing-cta {
          padding: var(--space-2) var(--space-3);
          font-size: var(--text-lg);
          min-width: 180px;
        }

        @media (max-width: 768px) {
          .landing-headline {
            font-size: var(--text-3xl);
          }

          .landing-subtext {
            font-size: var(--text-base);
          }
        }
      `}</style>
    </div>
  );
}

export default LandingPage;
