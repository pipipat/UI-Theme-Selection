import React from 'react';
import { useSettings } from '../context/SettingsContext';

const SettingsPanel = () => {
  const { theme, language, actions } = useSettings();

  return (
    <div className="card">
      <h2>Settings</h2>

      <div className="form-group">
        <label>Theme</label>
        <div className="button-group">
          <button
            className={theme === 'light' ? 'btn active-btn' : 'btn inactive-btn'}
            onClick={() => actions.setTheme('light')}
          >
            Light
          </button>
          <button
            className={theme === 'dark' ? 'btn active-btn' : 'btn inactive-btn'}
            onClick={() => actions.setTheme('dark')}
          >
            Dark
          </button>
        </div>
      </div>

      <div className="form-group">
        <label>Language</label>
        <div className="button-group">
          <button
            className={language === 'en' ? 'btn active-btn' : 'btn inactive-btn'}
            onClick={() => actions.setLanguage('en')}
          >
            EN - English
          </button>
          <button
            className={language === 'th' ? 'btn active-btn' : 'btn inactive-btn'}
            onClick={() => actions.setLanguage('th')}
          >
            TH - Thai
          </button>
        </div>
      </div>

      <button className="reset-btn" onClick={actions.resetSettings}>
        Reset Settings
      </button>
    </div>
  );
};

export default SettingsPanel;