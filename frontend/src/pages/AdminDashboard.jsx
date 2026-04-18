import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldCheck, CheckCircle, XCircle, FileText, Loader2, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchClaims = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:5000/api/admin/claims', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClaims(data);
    } catch (err) {
      console.error('Error fetching all claims', err);
    } finally {
      setLoading(false);
    }
  };

  const getLandArea = (details) => {
    if (!details) return 1;
    const match = String(details).match(/(\d+(\.\d+)?)/);
    return match ? parseFloat(match[1]) : 1;
  };

  const calculateInsurance = (lossPercentage, landDetails) => {
    const area = getLandArea(landDetails);
    const coveragePerUnit = 50000;
    const amount = ((lossPercentage || 0) / 100) * coveragePerUnit * area;
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  useEffect(() => {
    fetchClaims();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    setUpdating(id);
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/admin/claims/${id}/status`, 
        { status, adminComments: `Claim marked as ${status} by admin.` },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Refresh list
      fetchClaims();
    } catch (err) {
      console.error('Error updating claim', err);
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-primary-600" />
            Verification Center
          </h1>
          <p className="text-gray-500 mt-1">Review, analyze, and process farmer damage claims.</p>
        </div>
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-12 text-gray-500 flex flex-col items-center">
             <Loader2 className="h-8 w-8 animate-spin text-primary-500 mb-2" />
             Loading pending claims...
          </div>
        ) : claims.length === 0 ? (
          <div className="card p-12 text-center text-gray-500 font-medium">
            No claims to review currently.
          </div>
        ) : (
          claims.map(claim => (
            <div key={claim._id} className="card p-6 border-l-4 overflow-hidden relative" style={{
              borderLeftColor: claim.status === 'approved' ? '#22c55e' : 
                               claim.status === 'rejected' ? '#ef4444' : 
                               claim.status === 'under review' ? '#eab308' : '#3b82f6'
            }}>
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* Image & AI Analysis Side */}
                <div className="w-full md:w-1/3 flex flex-col gap-4">
                  <div className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                    <img src={`http://localhost:5000${claim.imagePath}`} alt="Damage Evidence" className="w-full h-48 object-cover" />
                  </div>
                  
                  <div className="bg-white border text-center border-gray-200 rounded-lg p-4 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-1 bg-primary-500"></div>
                    <p className="text-xs uppercase tracking-wider font-bold text-gray-500 mb-1">AI Damage Assessment</p>
                    <div className="text-3xl font-black text-gray-900 mb-1">{claim.damageAnalysis?.estimatedLoss}%</div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      claim.damageAnalysis?.estimatedLoss > 70 ? 'bg-red-100 text-red-800' :
                      claim.damageAnalysis?.estimatedLoss > 40 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {claim.damageAnalysis?.estimatedLoss > 70 ? 'Severe' : claim.damageAnalysis?.estimatedLoss > 40 ? 'Moderate' : 'Mild'}
                    </span>
                    <p className="text-xs text-gray-500 mt-2 italic px-2">"{claim.damageAnalysis?.aiReport}"</p>
                  </div>
                </div>

                {/* Claim Details & Actions Side */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{claim.cropType}</h3>
                        <p className="text-sm font-medium text-primary-700 flex items-center gap-1 mt-1">
                           <FileText className="w-4 h-4" /> Claim #{claim._id.slice(-6).toUpperCase()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                         claim.status === 'approved' ? 'bg-green-100 text-green-800' : 
                         claim.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                         claim.status === 'under review' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {claim.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">Farmer Name</p>
                        <p className="text-sm text-gray-900 font-medium">{claim.farmer?.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">Farmer Email</p>
                        <p className="text-sm text-gray-900 font-medium">{claim.farmer?.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">Incident Date</p>
                        <p className="text-sm text-gray-900 font-medium">{new Date(claim.dateOfDamage).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase">Location</p>
                        <p className="text-sm text-gray-900 font-medium">{claim.location}</p>
                      </div>
                      <div className="bg-green-50 p-2 rounded -mx-2 px-2 border border-green-100">
                        <p className="text-xs text-green-700 font-bold uppercase">Est. Payout</p>
                        <p className="text-base text-green-800 font-black">{calculateInsurance(claim.damageAnalysis?.estimatedLoss, claim.farmer?.landDetails)}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-gray-500 font-semibold uppercase">Farmer Description</p>
                        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100 mt-1">{claim.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {claim.status === 'submitted' || claim.status === 'under review' ? (
                    <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end gap-3">
                      {claim.status !== 'under review' && (
                        <button 
                          onClick={() => handleUpdateStatus(claim._id, 'under review')}
                          disabled={updating === claim._id}
                          className="btn-secondary flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4" /> Mark Under Review
                        </button>
                      )}
                      <button 
                         onClick={() => handleUpdateStatus(claim._id, 'rejected')}
                         disabled={updating === claim._id}
                         className="bg-red-50 text-red-600 hover:bg-red-100 font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition"
                      >
                         <XCircle className="w-4 h-4" /> Reject
                      </button>
                      <button 
                         onClick={() => handleUpdateStatus(claim._id, 'approved')}
                         disabled={updating === claim._id}
                         className="btn-primary flex items-center gap-2"
                      >
                         <CheckCircle className="w-4 h-4" /> Approve Claim
                      </button>
                    </div>
                  ) : (
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-500 italic">This claim has been processed and is currently <strong>{claim.status}</strong>.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
