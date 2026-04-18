import { Shield, Leaf, Users, Globe, CheckCircle2 } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="flex flex-col min-h-screen -mx-4 sm:-mx-6 lg:-mx-8 -my-8 bg-white pb-16">
      {/* Hero Header Section */}
      <div 
        className="relative bg-cover bg-center h-[50vh] flex items-center justify-center mb-16"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' 
        }}
      >
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10 w-full">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight drop-shadow-lg">
            Protecting Your Harvest, <span className="text-primary-400">Securing Your Future</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md">
            AgroGuard is a digital platform dedicated to simplifying and accelerating the crop insurance claim process for modern farmers worldwide.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="card p-8 bg-gradient-to-br from-green-50 to-white border-green-100">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-6">
            <Leaf className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To empower farmers by providing a transparent, efficient, and AI-driven insurance claim system. We aim to remove bureaucratic hurdles so farmers receive timely financial support during devastating crop losses.
          </p>
        </div>
        <div className="card p-8 bg-gradient-to-br from-blue-50 to-white border-blue-100">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
            <Globe className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            A world where agriculture is resilient against natural disasters. We envision a future where technology bridges the gap between hard-working farmers and insurance authorities, ensuring zero fraud and 100% trust.
          </p>
        </div>
      </div>

      {/* Features/Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Why Choose AgroGuard?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card p-6 border-t-4 border-t-primary-500 hover:-translate-y-1 transition-transform duration-300">
            <Shield className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Automated Verification</h3>
            <p className="text-sm text-gray-600">Our smart image processing estimates damage severity instantly, speeding up reviewer approvals.</p>
          </div>
          <div className="card p-6 border-t-4 border-t-primary-500 hover:-translate-y-1 transition-transform duration-300">
            <CheckCircle2 className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Total Transparency</h3>
            <p className="text-sm text-gray-600">Track your claim status in real-time. Know exactly where your application is, at any moment.</p>
          </div>
          <div className="card p-6 border-t-4 border-t-primary-500 hover:-translate-y-1 transition-transform duration-300">
            <Users className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">Built for Farmers</h3>
            <p className="text-sm text-gray-600">A simplified, mobile-friendly interface designed specifically for easy use straight from the field.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary-900 rounded-2xl p-10 text-center text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 opacity-10 blur-3xl w-64 h-64 bg-white rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4">Ready to secure your crops?</h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">Join thousands of farmers who trust AgroGuard for their insurance needs.</p>
          <a href="/register" className="inline-block bg-white text-primary-700 font-extrabold py-4 px-10 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
            Join the Community
          </a>
        </div>
      </div>
      </div>
    </div>
  );
};

export default AboutUs;
