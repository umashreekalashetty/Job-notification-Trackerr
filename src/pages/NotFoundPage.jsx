import { useNavigate } from 'react-router-dom';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1>Page Not Found</h1>
        <p className="not-found-subtext">
          The page you are looking for does not exist.
        </p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/')}
        >
          Go Home
        </button>
      </div>

      <style>{`
        .not-found-page {
          min-height: calc(100vh - 64px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-3);
        }

        .not-found-content {
          text-align: center;
          max-width: var(--max-width-text);
        }

        .not-found-content h1 {
          font-size: var(--text-3xl);
          margin-bottom: var(--space-2);
          color: var(--color-text-primary);
        }

        .not-found-subtext {
          font-size: var(--text-lg);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-4);
        }
      `}</style>
    </div>
  );
}

export default NotFoundPage;
