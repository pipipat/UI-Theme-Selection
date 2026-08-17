import React from 'react';
import { useSettings } from '../context/SettingsContext';

const PreviewCard = () => {
  const { theme, language } = useSettings();

  const previewMessage =
    language === 'en'
      ? 'This is your preference preview.'
      : 'นี่คือหน้าตัวอย่างการตั้งค่า';

  return (
    <div className="card preview-card">
      <h2>Settings Preview</h2>
      
      <div className="preview-row">
        <span className="row-label">Current Theme</span>
        <span className="row-value">{theme === 'light' ? 'Light' : 'Dark'}</span>
      </div>
      
      <div className="preview-row">
        <span className="row-label">Current Language</span>
        <span className="row-value">{language === 'en' ? 'English' : 'Thai'}</span>
      </div>

      {/* Spacer to push the message box to the bottom just like the photo */}
      <div className="spacer"></div>

      <div className="preview-message-box">
        {previewMessage}
      </div>
    </div>
  );
};

export default PreviewCard;