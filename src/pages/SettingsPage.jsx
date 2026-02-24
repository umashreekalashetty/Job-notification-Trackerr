import { useState, useEffect } from 'react';
import { locations, modes, experiences } from '../data/jobs';

const PREFERENCES_KEY = 'jobTrackerPreferences';

function SettingsPage() {
  const [preferences, setPreferences] = useState({
    roleKeywords: '',
    preferredLocations: [],
    preferredMode: [],
    experienceLevel: '',
    skills: '',
    minMatchScore: 40
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(PREFERENCES_KEY);
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLocationChange = (location) => {
    setPreferences(prev => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(location)
        ? prev.preferredLocations.filter(l => l !== location)
        : [...prev.preferredLocations, location]
    }));
  };

  const handleModeChange = (mode) => {
    setPreferences(prev => ({
      ...prev,
      preferredMode: prev.preferredMode.includes(mode)
        ? prev.preferredMode.filter(m => m !== mode)
        : [...prev.preferredMode, mode]
    }));
  };

  return (
    <div className="settings-page">
      <div className="settings-container">
        <div className="settings-header">
          <h2>Your Preferences</h2>
          <p className="text-secondary">Set your job matching criteria</p>
        </div>

        <div className="settings-form">
          <div className="form-group">
            <label htmlFor="roleKeywords">Role Keywords</label>
            <input
              type="text"
              id="roleKeywords"
              className="input"
              placeholder="e.g., Frontend, Backend, Full Stack"
              value={preferences.roleKeywords}
              onChange={(e) => setPreferences({...preferences, roleKeywords: e.target.value})}
            />
            <span className="form-hint">Comma-separated keywords to match in job titles</span>
          </div>

          <div className="form-group">
            <label>Preferred Locations</label>
            <div className="checkbox-group">
              {locations.map(location => (
                <label key={location} className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={preferences.preferredLocations.includes(location)}
                    onChange={() => handleLocationChange(location)}
                  />
                  <span>{location}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Preferred Mode</label>
            <div className="checkbox-group">
              {modes.map(mode => (
                <label key={mode} className="checkbox-wrapper">
                  <input
                    type="checkbox"
                    checked={preferences.preferredMode.includes(mode)}
                    onChange={() => handleModeChange(mode)}
                  />
                  <span>{mode}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="experienceLevel">Experience Level</label>
            <select
              id="experienceLevel"
              className="select"
              value={preferences.experienceLevel}
              onChange={(e) => setPreferences({...preferences, experienceLevel: e.target.value})}
            >
              <option value="">Select experience level</option>
              {experiences.map(exp => (
                <option key={exp} value={exp}>{exp}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="skills">Your Skills</label>
            <input
              type="text"
              id="skills"
              className="input"
              placeholder="e.g., React, Node.js, Python"
              value={preferences.skills}
              onChange={(e) => setPreferences({...preferences, skills: e.target.value})}
            />
            <span className="form-hint">Comma-separated skills to match with job requirements</span>
          </div>

          <div className="form-group">
            <label htmlFor="minMatchScore">
              Minimum Match Score: {preferences.minMatchScore}%
            </label>
            <input
              type="range"
              id="minMatchScore"
              className="slider"
              min="0"
              max="100"
              value={preferences.minMatchScore}
              onChange={(e) => setPreferences({...preferences, minMatchScore: parseInt(e.target.value)})}
            />
            <span className="form-hint">Jobs below this score will be filtered out when "Show only matches" is enabled</span>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Preferences'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .settings-page {
          padding: var(--space-4) var(--space-2);
        }

        .settings-container {
          max-width: 720px;
          margin: 0 auto;
        }

        .settings-header {
          margin-bottom: var(--space-4);
        }

        .settings-header h2 {
          margin-bottom: var(--space-1);
        }

        .settings-form {
          background-color: var(--color-background-white);
          border: 1px solid var(--color-border);
          border-radius: var(--border-radius);
          padding: var(--space-3);
        }

        .form-group {
          margin-bottom: var(--space-3);
        }

        .form-group label {
          display: block;
          font-weight: 500;
          margin-bottom: var(--space-1);
          color: var(--color-text-primary);
        }

        .form-hint {
          display: block;
          font-size: var(--text-sm);
          color: var(--color-text-muted);
          margin-top: 4px;
        }

        .checkbox-group {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-2);
        }

        .form-actions {
          margin-top: var(--space-4);
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-border);
        }
      `}</style>
    </div>
  );
}

export default SettingsPage;
