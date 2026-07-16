
import './App.css'


import Home from './Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Privacy from './Privacy'
import Terms from './Terms';
import DataPolicy from './DataPolicy';
import CookiePolicy from './CookiePolicy';


const App: React.FC = () => {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        
        {/* Main Content Area */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/data" element={<DataPolicy />} />
            <Route path='/cookie' element={<CookiePolicy />} />
          </Routes>
        </main>
    </div>
    </Router>
        )}


export default App