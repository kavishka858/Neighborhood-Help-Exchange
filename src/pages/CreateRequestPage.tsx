import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../utils/mockData';
import api from '../utils/api';
import { AlertCircleIcon } from 'lucide-react';
const CreateRequestPage = () => {
  const navigate = useNavigate();
  // In a real app, this would come from authentication context
  // Get current user from localStorage
  const userStr = localStorage.getItem('user');
  const currentUser = userStr ? JSON.parse(userStr) : null;

  React.useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
    }
  }, [currentUser, navigate]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    type: currentUser?.userType === 'worker' ? 'OFFER' : 'NEED'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description should be at least 20 characters';
    }
    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }
    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm() && currentUser) {
      setIsSubmitting(true);
      try {
        await api.post('/requests', {
          ...formData,
          userId: currentUser.id
        });
        navigate('/');
      } catch (error) {
        console.error('Failed to create request:', error);
        setErrors({ submit: 'Failed to create request. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  return <div className="bg-gray-50 min-h-screen w-full py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
          <h1 className="text-2xl font-bold mb-6">Create a Post</h1>
          
          {/* Post Type Selection */}
          <div className="mb-8 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
            <label className="block text-sm font-medium text-indigo-900 mb-3">
              What kind of post is this?
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'NEED' })}
                className={`py-3 px-4 rounded-md border-2 transition-all flex flex-col items-center ${
                  formData.type === 'NEED'
                    ? 'border-indigo-600 bg-white text-indigo-700 shadow-sm'
                    : 'border-transparent bg-indigo-100/50 text-indigo-600 hover:bg-indigo-100'
                }`}
              >
                <span className="font-bold text-lg">I Need Help</span>
                <span className="text-xs opacity-70">Request assistance from neighbors</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'OFFER' })}
                className={`py-3 px-4 rounded-md border-2 transition-all flex flex-col items-center ${
                  formData.type === 'OFFER'
                    ? 'border-green-600 bg-white text-green-700 shadow-sm'
                    : 'border-transparent bg-green-100/50 text-green-600 hover:bg-green-100'
                }`}
              >
                <span className="font-bold text-lg">I'm Offering Help</span>
                <span className="text-xs opacity-70">Share your skills or services</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.title ? 'border-red-500' : 'border-gray-300'}`} placeholder="E.g., Need help moving furniture" />
              {errors.title && <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircleIcon className="h-4 w-4 mr-1" />
                  {errors.title}
                </p>}
            </div>
            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.description ? 'border-red-500' : 'border-gray-300'}`} placeholder="Provide details about what you need help with, when you need it, etc."></textarea>
              {errors.description && <p className="mt-1 text-sm text-red-600 flex items-center">
                  <AlertCircleIcon className="h-4 w-4 mr-1" />
                  {errors.description}
                </p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select id="category" name="category" value={formData.category} onChange={handleChange} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.category ? 'border-red-500' : 'border-gray-300'}`}>
                  <option value="">Select a category</option>
                  {categories.map(category => <option key={category} value={category}>
                      {category}
                    </option>)}
                </select>
                {errors.category && <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircleIcon className="h-4 w-4 mr-1" />
                    {errors.category}
                  </p>}
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.location ? 'border-red-500' : 'border-gray-300'}`} placeholder="E.g., Main Street, 10001" />
                {errors.location && <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircleIcon className="h-4 w-4 mr-1" />
                    {errors.location}
                  </p>}
              </div>
            </div>
            <div className="flex justify-end space-x-4">
              <button type="button" onClick={() => navigate('/')} className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Cancel
              </button>
              {errors.submit && <p className="mb-4 text-sm text-red-600">{errors.submit}</p>}
              <button type="submit" disabled={isSubmitting} className={`px-6 py-2 ${formData.type === 'OFFER' ? 'bg-green-600 hover:bg-green-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}>
                {isSubmitting ? 'Posting...' : `Post ${formData.type === 'OFFER' ? 'Service Offer' : 'Help Request'}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>;
};
export default CreateRequestPage;