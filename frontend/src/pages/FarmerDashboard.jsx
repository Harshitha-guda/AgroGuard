import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { PlusCircle, Search, Activity, Sprout, Clock } from 'lucide-react';

const FarmerDashboard = () => {
  const [claims, setClaims] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data: claimsData } = await axios.get('http://localhost:5000/api/claims/my-claims', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        try {
          const { data: notifData } = await axios.get('http://localhost:5000/api/notifications', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setNotifications(notifData);
        } catch (e) {
          console.error('Error fetching notifications (Optional feature missing)', e);
        }

        setClaims(claimsData);
      } catch (err) {
        console.error('Error fetching data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'under review': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getLandArea = (details) => {
    if (!details) return 1;
    const match = String(details).match(/(\d+(\.\d+)?)/);
    return match ? parseFloat(match[1]) : 1;
  };

  const calculateInsurance = (lossPercentage) => {
    const area = getLandArea(user?.landDetails);
    const coveragePerUnit = 50000; // ₹50,000 base coverage per unit
    const amount = ((lossPercentage || 0) / 100) * coveragePerUnit * area;
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Farmer Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your crop insurance claims</p>
        </div>
        <Link to="/farmer/report-claim" className="btn-primary flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          Report New Damage
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Claims</p>
            <p className="text-2xl font-bold text-gray-900">{claims.length}</p>
          </div>
        </div>
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <Sprout className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Approved</p>
            <p className="text-2xl font-bold text-gray-900">{claims.filter(c => c.status === 'approved').length}</p>
          </div>
        </div>
        <div className="card p-6 flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-gray-900">{claims.filter(c => c.status === 'submitted' || c.status === 'under review').length}</p>
          </div>
        </div>
      </div>

      {notifications.length > 0 && (
        <div className="card mt-8 border-l-4 border-l-primary-500">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Recent Notifications</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {notifications.slice(0, 3).map(notif => (
              <div key={notif._id} className={`p-4 ${notif.read ? 'bg-white text-gray-600' : 'bg-green-50 text-gray-900 font-medium'}`}>
                {notif.message}
                <div className="text-xs text-gray-500 mt-1">{new Date(notif.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card mt-8">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Recent Claims</h2>
          <Link to="/farmer/track-claim" className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
            <Search className="w-4 h-4" /> View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                <th className="px-6 py-4 font-medium">Crop Type</th>
                <th className="px-6 py-4 font-medium">Date of Damage</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Est. Loss (AI)</th>
                <th className="px-6 py-4 font-medium">Payout Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">Loading claims...</td>
                </tr>
              ) : claims.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                    No claims filed yet. <Link to="/farmer/report-claim" className="text-primary-600 underline">File one now.</Link>
                  </td>
                </tr>
              ) : (
                claims.slice(0, 5).map((claim) => (
                  <tr key={claim._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{claim.cropType}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{new Date(claim.dateOfDamage).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${getStatusColor(claim.status)}`}>
                        {claim.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-700">{claim.damageAnalysis?.estimatedLoss}%</td>
                    <td className="px-6 py-4 text-sm font-bold">
                      {claim.status === 'approved' ? (
                        <span className="text-green-600 text-base">{calculateInsurance(claim.damageAnalysis?.estimatedLoss)}</span>
                      ) : claim.status === 'rejected' ? (
                        <span className="text-gray-400 line-through">{calculateInsurance(claim.damageAnalysis?.estimatedLoss)}</span>
                      ) : (
                        <div className="flex flex-col">
                          <span className="text-gray-600">{calculateInsurance(claim.damageAnalysis?.estimatedLoss)}</span>
                          <span className="text-[10px] text-yellow-600 font-semibold uppercase tracking-wider mt-0.5">Pending Approval</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
