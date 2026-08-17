import React from 'react';
import { useSettings } from '../context/SettingsContext';

const Header = () => {
  const { language } = useSettings();

  const title = language === 'en' ? 'Welcome' : 'ยินดีต้อนรับ';
  const subtitle = language === 'en' 
    ? 'Select the theme and language you want' 
    : 'เลือกธีมและภาษาที่คุณต้องการ';

  return (
    <header className="header">
      <span className="eyebrow">Screen settings</span>
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
    </header>
  );
};

export default Header;