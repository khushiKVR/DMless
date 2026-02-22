import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import LoginSignup from './pages/LoginSignup';
import Dashboard from './pages/Dashboard';
import CreateHiringLink from './pages/CreateHiringLink';
import CandidateApplication from './pages/CandidateApplication';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<LoginSignup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-link" element={<CreateHiringLink />} />
        <Route path="/apply/:linkId" element={<CandidateApplication />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
