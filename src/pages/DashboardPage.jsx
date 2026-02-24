import { useState, useEffect, useMemo } from 'react';
import { jobs, locations, modes, experiences, sources } from '../data/jobs';
import StatusSelector from '../components/StatusSelector';
import { STATUS_KEY } from '../components/StatusSelector';

const PREFERENCES_KEY = 'jobTrackerPreferences';
const SAVED_JOBS_KEY = 'jobTrackerSavedJobs';

function DashboardPage() {
  const [preferences, setPreferences] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  
  // Filter states
  const [keyword, setKeyword] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [modeFilter, setModeFilter] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const prefs = localStorage.getItem(PREFERENCES_KEY);
    if (prefs) {
      setPreferences(JSON.parse(prefs));
    }
    const saved = localStorage.getItem(SAVED_JOBS_KEY);
    if (saved) {
      setSavedJobs(JSON.parse(saved));
    }
  }, []);

  const calculateMatchScore = (job) => {
    if (!preferences) return 0;
    
    let score = 0;
    const roleKeywords = preferences.roleKeywords.toLowerCase().split(',').map(k => k.trim()).filter(Boolean);
    const userSkills = preferences.skills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    
    // +25 if roleKeyword in title
    if (roleKeywords.some(kw => job.title.toLowerCase().includes(kw))) {
      score += 25;
    }
    
    // +15 if roleKeyword in description
    if (roleKeywords.some(kw => job.description.toLowerCase().includes(kw))) {
      score += 15;
    }
    
    // +15 if location matches
    if (preferences.preferredLocations.includes(job.location)) {
      score += 15;
    }
    
    // +10 if mode matches
    if (preferences.preferredMode.includes(job.mode)) {
      score += 10;
    }
    
    // +10 if experience matches
    if (preferences.experienceLevel && job.experience === preferences.experienceLevel) {
      score += 10;
    }
    
    // +15 if skills overlap
    const jobSkills = job.skills.map(s => s.toLowerCase());
    if (userSkills.some(skill => jobSkills.some(js => js.includes(skill)))) {
      score += 15;
    }
    
    // +5 if posted within 2 days
    if (job.postedDaysAgo <= 2) {
      score += 5;
    }
    
    // +5 if source is LinkedIn
    if (job.source === 'LinkedIn') {
      score += 5;
    }
    
    return Math.min(score, 100);
  };

  const getScoreBadgeClass = (score) => {
    if (score >= 80) return 'badge-green';
    if (score >= 60) return 'badge-amber';
    if (score >= 40) return 'badge-neutral';
    return 'badge-grey';
  };

  const filteredJobs = useMemo(() => {
    let result = jobs.map(job => ({
      ...job,
      matchScore: calculateMatchScore(job)
    }));

    // Apply filters
    if (keyword) {
      const kw = keyword.toLowerCase();
      result = result.filter(job => 
        job.title.toLowerCase().includes(kw) || 
        job.company.toLowerCase().includes(kw)
      );
    }

    if (locationFilter) {
      result = result.filter(job => job.location === locationFilter);
    }

    if (modeFilter) {
      result = result.filter(job => job.mode === modeFilter);
    }

    if (experienceFilter) {
      result = result.filter(job => job.experience === experienceFilter);
    }

    if (sourceFilter) {
      result = result.filter(job => job.source === sourceFilter);
    }

    // Status filter
    if (statusFilter) {
      const stored = localStorage.getItem(STATUS_KEY);
      const statuses = stored ? JSON.parse(stored) : {};
      result = result.filter(job => {
        const jobStatus = statuses[job.id] || 'Not Applied';
        return jobStatus === statusFilter;
      });
    }

    // Show only matches toggle
    if (showOnlyMatches && preferences) {
      result = result.filter(job => job.matchScore >= preferences.minMatchScore);
    }

    // Sorting
    switch (sortBy) {
      case 'latest':
        result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        break;
      case 'matchScore':
        result.sort((a, b) => b.matchScore - a.matchScore);
        break;
      case 'salary':
        result.sort((a, b) => {
          const getMinSalary = (salary) => {
            const match = salary.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
          };
          return getMinSalary(b.salaryRange) - getMinSalary(a.salaryRange);
        });
        break;
      default:
        break;
    }

    return result;
  }, [keyword, locationFilter, modeFilter, experienceFilter, sourceFilter, statusFilter, sortBy, showOnlyMatches, preferences]);

  const handleSaveJob = (jobId) => {
    const newSaved = savedJobs.includes(jobId)
      ? savedJobs.filter(id => id !== jobId)
      : [...savedJobs, jobId];
    setSavedJobs(newSaved);
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(newSaved));
  };

  const isJobSaved = (jobId) => savedJobs.includes(jobId);

  const formatPostedDate = (days) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Job Dashboard</h2>
          <p className="text-secondary">Find your next opportunity</p>
        </div>

        {!preferences && (
          <div className="banner mb-3">
            <span>Set your preferences to activate intelligent matching.</span>
          </div>
        )}

        <div className="filter-bar">
          <input
            type="text"
            className="input"
            placeholder="Search by title or company..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          
          <select className="select" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="">All Locations</option>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>

          <select className="select" value={modeFilter} onChange={(e) => setModeFilter(e.target.value)}>
            <option value="">All Modes</option>
            {modes.map(mode => <option key={mode} value={mode}>{mode}</option>)}
          </select>

          <select className="select" value={experienceFilter} onChange={(e) => setExperienceFilter(e.target.value)}>
            <option value="">All Experience</option>
            {experiences.map(exp => <option key={exp} value={exp}>{exp}</option>)}
          </select>

          <select className="select" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="">All Sources</option>
            {sources.map(src => <option key={src} value={src}>{src}</option>)}
          </select>

          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="latest">Latest</option>
            <option value="matchScore">Match Score</option>
            <option value="salary">Salary</option>
          </select>

          <select className="select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Status</option>
            <option value="Not Applied">Not Applied</option>
            <option value="Applied">Applied</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>
        </div>

        {preferences && (
          <div className="toggle-section">
            <label className="toggle-wrapper">
              <div className={`toggle ${showOnlyMatches ? 'active' : ''}`} onClick={() => setShowOnlyMatches(!showOnlyMatches)}>
                <div className="toggle-thumb"></div>
              </div>
              <span>Show only jobs above my threshold ({preferences.minMatchScore}%)</span>
            </label>
          </div>
        )}

        <div className="jobs-count">
          Showing {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''}
        </div>

        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <h3>No jobs match your search</h3>
            <p>Adjust your filters or lower your match threshold to see more results.</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {filteredJobs.map(job => (
              <div key={job.id} className="job-card">
                <div className="job-card-header">
                  <div className="job-title-section">
                    <h3 className="job-title">{job.title}</h3>
                    <span className="company">{job.company}</span>
                  </div>
                  <span className={`badge ${getScoreBadgeClass(job.matchScore)}`}>
                    {job.matchScore}% match
                  </span>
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
                      className={`btn ${isJobSaved(job.id) ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => handleSaveJob(job.id)}
                    >
                      {isJobSaved(job.id) ? 'Saved' : 'Save'}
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
                className={`btn ${isJobSaved(selectedJob.id) ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleSaveJob(selectedJob.id)}
              >
                {isJobSaved(selectedJob.id) ? 'Saved' : 'Save Job'}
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
        .dashboard-page {
          padding: var(--space-4) var(--space-2);
        }

        .dashboard-container {
          max-width: var(--max-width-container);
          margin: 0 auto;
        }

        .dashboard-header {
          margin-bottom: var(--space-3);
        }

        .dashboard-header h2 {
          margin-bottom: var(--space-1);
        }

        .filter-bar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: var(--space-2);
          margin-bottom: var(--space-3);
          padding: var(--space-3);
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
        }

        .toggle-section {
          margin-bottom: var(--space-3);
          padding: var(--space-2);
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
        }

        .jobs-count {
          margin-bottom: var(--space-2);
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
          .filter-bar {
            grid-template-columns: 1fr;
          }

          .job-card-header {
            flex-direction: column;
            gap: var(--space-1);
          }

          .job-footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .job-actions {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default DashboardPage;
