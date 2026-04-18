import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col -mx-4 sm:-mx-6 lg:-mx-8 -my-8">
      {/* Hero Section with the requested image */}
      <div 
        className="relative bg-cover bg-center h-[90vh] flex items-center justify-center"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2832&q=80")' 
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
            Protecting Every <span className="text-primary-400">Harvest</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            AgroGuard uses advanced visual reasoning to verify crop damage instantly. Secure your livelihood with our seamless insurance platform designed by farmers, for farmers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/login" 
              className="px-8 py-4 text-lg font-bold rounded-full bg-primary-600 text-white hover:bg-primary-500 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Log In to Portal <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/about" 
              className="px-8 py-4 text-lg font-bold rounded-full bg-white text-gray-900 hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Discover About Us
            </Link>
          </div>
        </div>

        {/* Fancy bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
           <svg viewBox="0 0 1440 120" className="w-full h-[60px] md:h-[120px] fill-gray-50 preserve-3d" preserveAspectRatio="none">
             <path d="M0,120 C320,0 420,0 1440,120 L1440,120 L0,120 Z"></path>
           </svg>
        </div>
      </div>

      {/* Feature Highlights Section */}
      <div className="py-24 bg-gray-50 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Farm With AgroGuard?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Damage Intelligence</h3>
              <p className="text-gray-600 leading-relaxed">Simply upload an image of your damaged crops, and our model immediately assesses the loss percentage fairly.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Guaranteed Payouts</h3>
              <p className="text-gray-600 leading-relaxed">No more waiting months for an adjuster. Fast-tracked verification means capital reaches your bank exactly when you need it.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community First</h3>
              <p className="text-gray-600 leading-relaxed">Join a network of thousands of farmers backing each other up against extreme weather and pests.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
