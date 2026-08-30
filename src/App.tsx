import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import CropRecommendation from './pages/CropRecommendation';
import YieldForecast from './pages/YieldForecast';
import DataManagement from './pages/DataManagement';
import ChatSupport from './pages/ChatSupport';
import HelpSupport from './pages/HelpSupport';

function App() {

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/crop-recommendation" element={<CropRecommendation />} />
              <Route path="/yield-forecast" element={<YieldForecast />} />
              <Route path="/data-management" element={<DataManagement />} />
              <Route path="/chat-support" element={<ChatSupport />} />
              <Route path="/help" element={<HelpSupport />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
