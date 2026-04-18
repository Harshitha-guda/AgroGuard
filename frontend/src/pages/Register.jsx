import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, MapPin, AlertCircle, Loader2 } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', landDetails: ''
  });
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setCertificate(e.target.files[0]);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('password', formData.password);
      data.append('role', 'farmer');
      data.append('landDetails', formData.landDetails);
      if (certificate) {
        data.append('certificate', certificate);
      }

      const response = await axios.post('http://localhost:5000/api/auth/register', data);
      
      const userData = response.data;

      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', userData.token);
      navigate('/farmer/dashboard');
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[90vh] -mx-4 sm:-mx-6 lg:-mx-8 -my-8 bg-white">
      {/* Left side: Creative Farmer's Field Image */}
      <div 
        className="hidden lg:flex lg:w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/40 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
          <h2 className="text-4xl font-extrabold mb-4 tracking-tight drop-shadow-md">Protect Your Hard Work</h2>
          <p className="text-lg text-green-50 max-w-md drop-shadow-sm font-medium">
            Register today and secure your crop yields against unpredictable weather and pests.
          </p>
        </div>
      </div>

      {/* Right side: Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-lg bg-white p-8 sm:p-10 shadow-xl rounded-2xl border border-gray-100 my-8">
          <div className="text-center mb-8">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="h-8 w-8 text-primary-600" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create an Account</h2>
            <p className="text-sm text-gray-500 mt-2">Join AgroGuard to protect your harvests</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg flex items-center gap-2 mb-6 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  name="name"
                  required 
                  className="input-field pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary-500" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="email" 
                  name="email"
                  required 
                  className="input-field pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary-500" 
                  placeholder="farmer@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type="password" 
                    name="password"
                    required 
                    className="input-field pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary-500" 
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type="password" 
                    name="confirmPassword"
                    required 
                    className="input-field pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary-500" 
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Land Details / Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  name="landDetails"
                  required 
                  className="input-field pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-primary-500" 
                  placeholder="Plot 42, Green Valley"
                  value={formData.landDetails}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Farmer Certificate</label>
              <div className="relative">
                <input 
                  type="file" 
                  name="certificate"
                  accept=".jpg,.jpeg,.png,.pdf"
                  required
                  className="input-field px-3 py-2 text-sm bg-gray-50 border-gray-200 focus:bg-white focus:border-primary-500" 
                  onChange={handleFileChange}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">Please upload a valid PDF or Image format.</p>
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full flex justify-center items-center h-12 mt-8 text-base font-semibold shadow-md hover:shadow-lg transition-all"
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Secure Account'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600 border-t border-gray-100 pt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700 transition">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
