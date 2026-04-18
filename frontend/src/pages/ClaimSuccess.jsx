import { CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const ClaimSuccess = () => {
  const location = useLocation();
  const claimId = location.state?.claimId || 'Pending_ID';

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <div className="card max-w-lg w-full p-8 text-center relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-green-50 to-white -z-10"></div>
        <div className="absolute -top-10 -right-10 text-green-100 opacity-50 -z-10">
          <ShieldCheck className="w-40 h-40" />
        </div>

        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle className="w-10 h-10" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Claim Submitted!</h1>
        <p className="text-gray-500 mb-6">
          Your crop damage claim has been successfully recorded. Our AI has generated a preliminary assessment, and an admin will review it shortly.
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mb-8 border border-gray-100">
          <p className="text-sm text-gray-500 uppercase font-semibold tracking-wider mb-1">Claim Reference ID</p>
          <p className="text-lg font-mono font-bold text-gray-900">{claimId}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/farmer/track-claim" className="btn-primary flex justify-center items-center gap-2 flex-1">
            Track Status <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/farmer/dashboard" className="btn-secondary flex justify-center items-center flex-1">
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ClaimSuccess;
