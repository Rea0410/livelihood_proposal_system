import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Proposals from './pages/proposals';
import Incoming from './pages/incoming';
import IncomingDetail from "./pages/IncomingDetail";
import Dashboard from './pages/RegionalOffice/dashboard';
import History from './pages/history';


//Regional Office
import RegionalOfficeProposals from './pages/RegionalOffice/proposalsRO';
import RegionalOfficeIncoming from './pages/RegionalOffice/incomingRO';
import RegionalOfficeHistory from './pages/RegionalOffice/historyRO';
import RegionalOfficeDashboard from './pages/RegionalOffice/dashboard';

// Field Offices Routes 
import FoDashboard from './pages/Fo-dashboard/fo-dashboard';
import FoHome from './pages/Fo-dashboard/fo-dashboard';
import FOProposals from './pages/Fo-dashboard/FO-Proposal';
import Login from './pages/Login/login';








function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path="/home" element={<Home/>} />
        <Route path="/proposals" element={<Proposals />} />
        <Route path="/incoming" element={<Incoming />} />
        <Route path="/incoming/:control_no" element={<IncomingDetail />} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/history" element={<History/>} />
        <Route path="/RegionalOffice/proposals" element={<RegionalOfficeProposals/>} />
        <Route path="/RegionalOffice/incoming" element={<RegionalOfficeIncoming/>} />
        <Route path="/RegionalOffice/dashboard" element={<RegionalOfficeDashboard/>} />
        <Route path="/RegionalOffice/history" element={<RegionalOfficeHistory/>} />
        

        {/* FO Dashboard parent */}
        <Route path="/fo-dashboard/*" element={<FoDashboard />} />
        <Route path="/home/*" element={<FoHome />} />
        <Route path="/FoProposals/*" element={<FOProposals />} />
 
             {/* Login */}
             <Route path="/*" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;
