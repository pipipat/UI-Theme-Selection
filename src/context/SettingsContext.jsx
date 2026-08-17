import React, { createContext, useState, useEffect, useContext } from 'react';

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
  const defaultSettings = { theme: 'light', language: 'en' };

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('app-settings');
      return saved ? JSON.parse(saved) : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
  }, [settings]);

  const actions = {
    setTheme: (theme) => setSettings((prev) => ({ ...prev, theme })),
    setLanguage: (language) => setSettings((prev) => ({ ...prev, language })),
    resetSettings: () => setSettings(defaultSettings),
  };

  return (
    <SettingsContext.Provider
      value={{
        theme: settings.theme,
        language: settings.language,
        actions,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};