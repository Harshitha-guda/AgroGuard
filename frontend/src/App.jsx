import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ReportClaim from './pages/ReportClaim';
import TrackClaim from './pages/TrackClaim';
import ClaimSuccess from './pages/ClaimSuccess';
import AboutUs from './pages/AboutUs';
import Home from './pages/Home';

function App() {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link to="/" className="text-2xl font-bold tracking-tight text-primary-600 flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-2.5L12 9 8 11.5Z"/><path d="m16 9-2.5-4L11 8l2.5 4Z"/><path d="M4 14l2.5-4L9 11l-2.5 4Z"/><path d="M22 17v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2"/></svg>
                  AgroGuard
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition mr-4">About Us</Link>
                    <span className="text-sm text-gray-600 font-medium border-l border-gray-300 pl-4">Hello, {user.name}</span>
                    <button 
                      onClick={() => { localStorage.removeItem('user'); window.location.href = '/'; }}
                      className="text-sm font-medium text-red-600 hover:text-red-700 transition"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-primary-600 transition mr-2">About Us</Link>
                    <a href="/login" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition border-l border-gray-300 pl-4">Log in</a>
                    <a href="/register" className="btn-primary text-sm px-5">Get Started</a>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/farmer/dashboard'} /> : <Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
            <Route path="/farmer/report-claim" element={<ReportClaim />} />
            <Route path="/farmer/claim-success" element={<ClaimSuccess />} />
            <Route path="/farmer/track-claim" element={<TrackClaim />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
