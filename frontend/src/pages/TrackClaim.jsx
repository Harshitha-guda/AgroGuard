import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

const TrackClaim = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  const getLandArea = (details) => {
    if (!details) return 1;
    const match = String(details).match(/(\d+(\.\d+)?)/);
    return match ? parseFloat(match[1]) : 1;
  };

  const calculateInsurance = (lossPercentage) => {
    const area = getLandArea(user?.landDetails);
    const coveragePerUnit = 50000;
    const amount = ((lossPercentage || 0) / 100) * coveragePerUnit * area;
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get('http://localhost:5000/api/claims/my-claims', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setClaims(data);
      } catch (err) {
        console.error('Error fetching claims', err);
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return <CheckCircle2 className="w-6 h-6 text-green-500" />;
      case 'rejected': return <XCircle className="w-6 h-6 text-red-500" />;
      case 'under review': return <AlertCircle className="w-6 h-6 text-yellow-500" />;
      default: return <Clock className="w-6 h-6 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/farmer/dashboard" className="text-sm font-medium text-gray-500 hover:text-primary-600 flex items-center gap-1 transition-colors w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-4">Track Progress</h1>
        <p className="text-gray-500 mt-1">Monitor the verification status of your submitted claims.</p>
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading your claims...</div>
        ) : claims.length === 0 ? (
          <div className="card p-12 text-center text-gray-500">
            You have not submitted any claims yet.
            <div className="mt-4">
              <Link to="/farmer/report-claim" className="btn-primary inline-block">Report Damage Now</Link>
            </div>
          </div>
        ) : (
          claims.map(claim => (
            <div key={claim._id} className="card p-6 flex flex-col md:flex-row gap-6 relative overflow-hidden">
              {/* Status color bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                claim.status === 'approved' ? 'bg-green-500' : 
                claim.status === 'rejected' ? 'bg-red-500' : 
                claim.status === 'under review' ? 'bg-yellow-500' : 'bg-blue-500'
              }`}></div>
              
              <div className="w-full md:w-1/4">
                <img src={`http://localhost:5000${claim.imagePath}`} alt="Damage" className="w-full h-32 object-cover rounded-lg shadow-sm border border-gray-100" />
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{claim.cropType} Claim</h3>
                    <p className="text-sm text-gray-500">Filed on {new Date(claim.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(claim.status)}
                      <span className="font-semibold text-gray-800 capitalize tracking-wide">{claim.status}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Location</p>
                    <p className="text-sm text-gray-800 font-medium">{claim.location}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Date of Incident</p>
                    <p className="text-sm text-gray-800 font-medium">{new Date(claim.dateOfDamage).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Est. Payout</p>
                    <p className="text-sm text-green-600 font-bold">{calculateInsurance(claim.damageAnalysis.estimatedLoss)}</p>
                  </div>
                  <div className="col-span-3">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">AI Damage Estimation</p>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${claim.damageAnalysis.estimatedLoss > 70 ? 'bg-red-500' : claim.damageAnalysis.estimatedLoss > 40 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                          style={{width: `${claim.damageAnalysis.estimatedLoss}%`}}
                        ></div>
                      </div>
                      <span className="text-sm font-bold w-12 text-right">{claim.damageAnalysis.estimatedLoss}%</span>
                    </div>
                    <p className="text-sm text-gray-600 italic mt-1 font-medium bg-gray-50 p-2 border border-gray-100 rounded">
                      " {claim.damageAnalysis.aiReport} "
                    </p>
                  </div>
                </div>

                {claim.adminComments && (
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Reviewer Comments</p>
                    <p className="text-sm text-gray-800 bg-blue-50 p-3 rounded-lg border border-blue-100">{claim.adminComments}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TrackClaim;
