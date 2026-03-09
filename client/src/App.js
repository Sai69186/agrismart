import React, { useState } from 'react';
import './App.css';
import Home from './components/Home';
import ScanCrop from './components/ScanCrop';
import VoiceAssistant from './components/VoiceAssistant';
import Recommendations from './components/Recommendations';
import WeatherAlert from './components/WeatherAlert';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'scan':
        return <ScanCrop setCurrentPage={setCurrentPage} />;
      case 'voice':
        return <VoiceAssistant setCurrentPage={setCurrentPage} />;
      case 'recommendations':
        return <Recommendations setCurrentPage={setCurrentPage} />;
      case 'weather':
        return <WeatherAlert setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
