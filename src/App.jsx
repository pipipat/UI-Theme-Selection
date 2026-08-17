import React from 'react';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import Header from './components/Header';
import SettingsPanel from './components/SettingsPanel';
import PreviewCard from './components/PreviewCard';
import './App.css';

const AppContent = () => {
  const { theme } = useSettings();

  return (
    <div className={`app-wrapper ${theme}`}>
      <div className="container">
        <Header />
        <main className="content-grid">
          <SettingsPanel />
          <PreviewCard />
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}