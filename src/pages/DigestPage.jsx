import { useState, useEffect } from 'react';
import { jobs } from '../data/jobs';
import { STATUS_HISTORY_KEY, STATUS_OPTIONS } from '../components/StatusSelector';

const PREFERENCES_KEY = 'jobTrackerPreferences';

function DigestPage() {
  const [preferences, setPreferences] = useState(null);
  const [digest, setDigest] = useState(null);
  const [copied, setCopied] = useState(false);
  const [statusHistory, setStatusHistory] = useState([]);

  useEffect(() => {
    const prefs = localStorage.getItem(PREFERENCES_KEY);
    if (prefs) {
      setPreferences(JSON.parse(prefs));
    }
    loadOrGenerateDigest();
    loadStatusHistory();
  }, []);

  const getTodayKey = () => {
    const today = new Date();
    return `jobTrackerDigest_${today.toISOString().split('T')[0]}`;
  };

  const calculateMatchScore = (job, prefs) => {
    if (!prefs) return 0;
    
    let score = 0;
    const roleKeywords = prefs.roleKeywords.toLowerCase().split(',').map(k => k.trim()).filter(Boolean);
    const userSkills = prefs.skills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    
    if (roleKeywords.some(kw => job.title.toLowerCase().includes(kw))) score += 25;
    if (roleKeywords.some(kw => job.description.toLowerCase().includes(kw))) score += 15;
    if (prefs.preferredLocations.includes(job.location)) score += 15;
    if (prefs.preferredMode.includes(job.mode)) score += 10;
    if (prefs.experienceLevel && job.experience === prefs.experienceLevel) score += 10;
    const jobSkills = job.skills.map(s => s.toLowerCase());
    if (userSkills.some(skill => jobSkills.some(js => js.includes(skill)))) score += 15;
    if (job.postedDaysAgo <= 2) score += 5;
    if (job.source === 'LinkedIn') score += 5;
    
    return Math.min(score, 100);
  };

  const loadOrGenerateDigest = () => {
    const todayKey = getTodayKey();
    const existingDigest = localStorage.getItem(todayKey);
    
    if (existingDigest) {
      setDigest(JSON.parse(existingDigest));
    }
  };

  const generateDigest = () => {
    const prefs = preferences || { minMatchScore: 40 };
    
    const scoredJobs = jobs.map(job => ({
      ...job,
      matchScore: calculateMatchScore(job, prefs)
    }));

    // Sort by matchScore desc, then postedDaysAgo asc
    scoredJobs.sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.postedDaysAgo - b.postedDaysAgo;
    });

    const topJobs = scoredJobs.slice(0, 10);
    const todayKey = getTodayKey();
    const newDigest = {
      date: new Date().toISOString().split('T')[0],
      jobs: topJobs
    };
    
    localStorage.setItem(todayKey, JSON.stringify(newDigest));
    setDigest(newDigest);
  };

  const copyToClipboard = () => {
    if (!digest) return;
    
    let text = `Top 10 Jobs For You — 9AM Digest\n`;
    text += `Date: ${digest.date}\n\n`;
    
    digest.jobs.forEach((job, index) => {
      text += `${index + 1}. ${job.title} at ${job.company}\n`;
      text += `   Location: ${job.location} • ${job.mode}\n`;
      text += `   Experience: ${job.experience}\n`;
      text += `   Match Score: ${job.matchScore}%\n`;
      text += `   Apply: ${job.applyUrl}\n\n`;
    });
    
    text += `This digest was generated based on your preferences.`;
    
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const loadStatusHistory = () => {
    const stored = localStorage.getItem(STATUS_HISTORY_KEY);
    if (stored) {
      setStatusHistory(JSON.parse(stored));
    }
  };

  const formatRelativeTime = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getStatusColor = (status) => {
    const option = STATUS_OPTIONS.find(opt => opt.value === status);
    return option ? option.color : 'neutral';
  };

  return (
    <div className="digest-page">
      <div className="digest-container">
        <div className="digest-header">
          <h2>Daily Digest</h2>
          <p className="text-secondary">Your personalized job summary</p>
        </div>

        <div className="digest-actions">
          <button className="btn btn-primary" onClick={generateDigest}>
            {digest ? 'Regenerate Today\'s Digest' : 'Generate Today\'s 9AM Digest (Simulated)'}
          </button>
        </div>

        {!digest ? (
          <div className="empty-state">
            <h3>No digest generated yet</h3>
            <p>Click the button above to generate your personalized job digest based on your preferences.</p>
          </div>
        ) : (
          <div className="digest-card">
            <div className="digest-email-header">
              <h3>Top 10 Jobs For You — 9AM Digest</h3>
              <p className="digest-date">{formatDate(digest.date)}</p>
            </div>

            <div className="digest-jobs">
              {digest.jobs.map((job, index) => (
                <div key={job.id} className="digest-job-item">
                  <div className="digest-job-number">{index + 1}</div>
                  <div className="digest-job-content">
                    <h4 className="digest-job-title">{job.title}</h4>
                    <p className="digest-job-company">{job.company}</p>
                    <div className="digest-job-meta">
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.experience}</span>
                      <span>•</span>
                      <span className={`badge ${job.matchScore >= 80 ? 'badge-green' : job.matchScore >= 60 ? 'badge-amber' : 'badge-neutral'}`}>
                        {job.matchScore}% match
                      </span>
                    </div>
                    <a 
                      href={job.applyUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Apply
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="digest-footer">
              <p>This digest was generated based on your preferences.</p>
              <button className="btn btn-secondary" onClick={copyToClipboard}>
                {copied ? 'Copied!' : 'Copy Digest to Clipboard'}
              </button>
            </div>
          </div>
        )}

        {/* Recent Status Updates Section */}
        <div className="status-updates-section">
          <h3>Recent Status Updates</h3>
          {statusHistory.length === 0 ? (
            <div className="empty-state-small">
              <p>No status updates yet. Change job statuses to see them here.</p>
            </div>
          ) : (
            <div className="status-updates-list">
              {statusHistory.slice(0, 10).map((update, index) => (
                <div key={index} className="status-update-item">
                  <div className="status-update-info">
                    <span className="status-update-title">{update.jobTitle}</span>
                    <span className="status-update-company">{update.company}</span>
                  </div>
                  <div className="status-update-meta">
                    <span className={`badge badge-${getStatusColor(update.status)}`}>
                      {update.status}
                    </span>
                    <span className="text-muted">{formatRelativeTime(update.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .digest-page {
          padding: var(--space-4) var(--space-2);
        }

        .digest-container {
          max-width: 720px;
          margin: 0 auto;
        }

        .digest-header {
          margin-bottom: var(--space-3);
        }

        .digest-header h2 {
          margin-bottom: var(--space-1);
        }

        .digest-actions {
          margin-bottom: var(--space-4);
          text-align: center;
        }

        .digest-card {
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          padding: var(--space-4);
        }

        .digest-email-header {
          text-align: center;
          padding-bottom: var(--space-3);
          border-bottom: 1px solid var(--color-border);
          margin-bottom: var(--space-3);
        }

        .digest-email-header h3 {
          margin-bottom: var(--space-1);
        }

        .digest-date {
          color: var(--color-text-secondary);
          font-size: var(--text-base);
        }

        .digest-jobs {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .digest-job-item {
          display: flex;
          gap: var(--space-2);
          padding: var(--space-2);
          border-bottom: 1px solid var(--color-border-subtle);
        }

        .digest-job-item:last-child {
          border-bottom: none;
        }

        .digest-job-number {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--color-accent);
          color: white;
          border-radius: 50%;
          font-weight: 600;
          font-size: var(--text-sm);
          flex-shrink: 0;
        }

        .digest-job-content {
          flex: 1;
        }

        .digest-job-title {
          font-size: var(--text-lg);
          margin-bottom: 4px;
        }

        .digest-job-company {
          color: var(--color-text-secondary);
          margin-bottom: var(--space-1);
        }

        .digest-job-meta {
          display: flex;
          align-items: center;
          gap: var(--space-1);
          color: var(--color-text-secondary);
          font-size: var(--text-sm);
          margin-bottom: var(--space-1);
          flex-wrap: wrap;
        }

        .btn-sm {
          padding: 4px 12px;
          font-size: var(--text-sm);
        }

        .digest-footer {
          margin-top: var(--space-4);
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-border);
          text-align: center;
        }

        .digest-footer p {
          color: var(--color-text-muted);
          font-size: var(--text-sm);
          margin-bottom: var(--space-2);
        }

        .status-updates-section {
          margin-top: var(--space-4);
          padding: var(--space-3);
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
        }

        .status-updates-section h3 {
          margin-bottom: var(--space-3);
          font-size: var(--text-xl);
        }

        .empty-state-small {
          text-align: center;
          padding: var(--space-3);
          color: var(--color-text-muted);
        }

        .status-updates-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .status-update-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-2);
          border-bottom: 1px solid var(--color-border-subtle);
        }

        .status-update-item:last-child {
          border-bottom: none;
        }

        .status-update-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .status-update-title {
          font-weight: 500;
          color: var(--color-text-primary);
        }

        .status-update-company {
          font-size: var(--text-sm);
          color: var(--color-text-secondary);
        }

        .status-update-meta {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        @media (max-width: 768px) {
          .digest-card {
            padding: var(--space-3);
          }

          .digest-job-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
          }

          .status-update-item {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-1);
          }
        }
      `}</style>
    </div>
  );
}

export default DigestPage;
