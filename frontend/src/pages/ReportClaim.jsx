import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UploadCloud, FileText, Calendar, MapPin, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ReportClaim = () => {
  const [formData, setFormData] = useState({
    cropType: '',
    location: '',
    dateOfDamage: '',
    description: ''
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      return setError('Please upload an image of the crop damage.');
    }

    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      data.append('cropType', formData.cropType);
      data.append('location', formData.location);
      data.append('dateOfDamage', formData.dateOfDamage);
      data.append('description', formData.description);
      data.append('damageImage', image);

      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/claims/report', data, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      navigate('/farmer/claim-success', { state: { claimId: response.data._id } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit claim.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link to="/farmer/dashboard" className="text-sm font-medium text-gray-500 hover:text-primary-600 flex items-center gap-1 transition-colors w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-4">Report Crop Damage</h1>
        <p className="text-gray-500 mt-1">Submit your insurance claim with visual evidence.</p>
      </div>

      <div className="card p-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg flex items-center gap-2 mb-6 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FileText className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  name="cropType"
                  required 
                  className="input-field pl-10" 
                  placeholder="Wheat, Corn, Rice..."
                  value={formData.cropType}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Damage</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="date" 
                  name="dateOfDamage"
                  required 
                  className="input-field pl-10" 
                  value={formData.dateOfDamage}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location Details</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
              <input 
                type="text" 
                name="location"
                required 
                className="input-field pl-10" 
                placeholder="Field sector, plot number, etc."
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description of Damage</label>
            <textarea 
              name="description"
              required 
              rows="4"
              className="input-field" 
              placeholder="Describe the cause of damage (e.g. Flood, Hailstorm, Pests) and visible impact..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Evidence (Image/Video)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-500 transition-colors bg-gray-50">
              <div className="space-y-1 text-center">
                {imagePreview ? (
                  <div className="mb-4">
                    <img src={imagePreview} alt="Preview" className="mx-auto h-48 object-cover rounded shadow-sm border border-gray-200" />
                  </div>
                ) : (
                  <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                )}
                <div className="flex text-sm text-gray-600 justify-center">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none px-2 py-1">
                    <span>{imagePreview ? 'Change Image' : 'Upload a file'}</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*,video/mp4" />
                  </label>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, MP4 up to 10MB</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <Link to="/farmer/dashboard" className="btn-secondary mr-3 text-sm">Cancel</Link>
            <button 
              type="submit" 
              className="btn-primary flex items-center gap-2 pl-4 pr-6 box-border h-10 min-w-[140px] justify-center"
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Claim'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportClaim;
