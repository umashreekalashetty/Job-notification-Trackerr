import { useState, useEffect } from 'react';
import { jobs } from '../data/jobs';
import StatusSelector from '../components/StatusSelector';

const SAVED_JOBS_KEY = 'jobTrackerSavedJobs';

function SavedPage() {
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(SAVED_JOBS_KEY);
    if (saved) {
      setSavedJobIds(JSON.parse(saved));
    }
  }, []);

  const savedJobs = jobs.filter(job => savedJobIds.includes(job.id));

  const handleRemoveJob = (jobId) => {
    const newSaved = savedJobIds.filter(id => id !== jobId);
    setSavedJobIds(newSaved);
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(newSaved));
  };

  const formatPostedDate = (days) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="saved-page">
      <div className="saved-container">
        <div className="saved-header">
          <h2>Saved Jobs</h2>
          <p className="text-secondary">Your curated list of opportunities</p>
        </div>

        {savedJobs.length === 0 ? (
          <div className="empty-state">
            <h3>No saved jobs yet</h3>
            <p>Browse the dashboard and save jobs that interest you. They will appear here for quick access.</p>
          </div>
        ) : (
          <>
            <div className="saved-count">
              {savedJobs.length} job{savedJobs.length !== 1 ? 's' : ''} saved
            </div>
            <div className="jobs-grid">
              {savedJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div className="job-card-header">
                    <div className="job-title-section">
                      <h3 className="job-title">{job.title}</h3>
                      <span className="company">{job.company}</span>
                    </div>
                  </div>

                  <div className="job-meta">
                    <span>{job.location} • {job.mode}</span>
                    <span>{job.experience}</span>
                    <span>{job.salaryRange}</span>
                  </div>

                  <div className="job-footer">
                    <div className="job-badges">
                      <span className="badge badge-neutral">{job.source}</span>
                      <span className="text-muted">{formatPostedDate(job.postedDaysAgo)}</span>
                    </div>
                    <div className="job-actions">
                      <StatusSelector 
                        jobId={job.id} 
                        jobTitle={job.title}
                        company={job.company}
                      />
                      <button className="btn btn-secondary" onClick={() => setSelectedJob(job)}>
                        View
                      </button>
                      <button 
                        className="btn btn-secondary"
                        onClick={() => handleRemoveJob(job.id)}
                      >
                        Remove
                      </button>
                      <a 
                        href={job.applyUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-primary"
                      >
                        Apply
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {selectedJob && (
        <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>{selectedJob.title}</h3>
                <p className="text-secondary">{selectedJob.company}</p>
              </div>
              <button className="btn btn-ghost" onClick={() => setSelectedJob(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="job-detail-meta">
                <p><strong>Location:</strong> {selectedJob.location} • {selectedJob.mode}</p>
                <p><strong>Experience:</strong> {selectedJob.experience}</p>
                <p><strong>Salary:</strong> {selectedJob.salaryRange}</p>
                <p><strong>Source:</strong> {selectedJob.source}</p>
                <p><strong>Posted:</strong> {formatPostedDate(selectedJob.postedDaysAgo)}</p>
              </div>
              <div className="job-skills">
                <strong>Skills:</strong>
                <div className="skills-list">
                  {selectedJob.skills.map(skill => (
                    <span key={skill} className="badge badge-neutral">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="job-description">
                <strong>Description:</strong>
                <p>{selectedJob.description}</p>
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={() => handleRemoveJob(selectedJob.id)}
              >
                Remove from Saved
              </button>
              <a 
                href={selectedJob.applyUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .saved-page {
          padding: var(--space-4) var(--space-2);
        }

        .saved-container {
          max-width: var(--max-width-container);
          margin: 0 auto;
        }

        .saved-header {
          margin-bottom: var(--space-3);
        }

        .saved-header h2 {
          margin-bottom: var(--space-1);
        }

        .saved-count {
          margin-bottom: var(--space-3);
          color: var(--color-text-secondary);
          font-size: var(--text-sm);
        }

        .jobs-grid {
          display: grid;
          gap: var(--space-3);
        }

        .job-card {
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          padding: var(--space-3);
        }

        .job-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-2);
        }

        .job-title {
          font-size: var(--text-lg);
          margin-bottom: 4px;
        }

        .company {
          color: var(--color-text-secondary);
          font-size: var(--text-base);
        }

        .job-meta {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
          color: var(--color-text-secondary);
          font-size: var(--text-sm);
          margin-bottom: var(--space-2);
        }

        .job-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        .job-badges {
          display: flex;
          align-items: center;
          gap: var(--space-1);
        }

        .job-actions {
          display: flex;
          gap: var(--space-1);
        }

        .job-detail-meta {
          margin-bottom: var(--space-3);
        }

        .job-detail-meta p {
          margin-bottom: var(--space-1);
        }

        .job-skills {
          margin-bottom: var(--space-3);
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: var(--space-1);
        }

        .job-description p {
          margin-top: var(--space-1);
        }

        @media (max-width: 768px) {
          .job-footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}

export default SavedPage;
