import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../utils/mockData';
import api from '../utils/api';
import RequestCard from '../components/RequestCard';
import { SearchIcon, FilterIcon, PlusIcon } from 'lucide-react';
const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('NEED'); // 'NEED' or 'OFFER'
  const [selectedStatus, setSelectedStatus] = useState(''); // '', 'open', 'in-progress', 'completed'
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      try {
        let endpoint = `/requests?type=${selectedType}&`;
        if (selectedCategory) endpoint += `category=${selectedCategory}&`;
        if (selectedStatus) endpoint += `status=${selectedStatus}&`;
        if (searchTerm) endpoint += `search=${searchTerm}`;
        const data = await api.get(endpoint);
        setRequests(data);
      } catch (error) {
        console.error('Failed to fetch requests:', error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchRequests();
    }, 300); // Debounce search

    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedType, selectedStatus]);
  return <div className="bg-gray-50 min-h-screen w-full">
      {/* Hero Section */}
      <section className="bg-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Neighborhood Help Exchange
            </h1>
            <p className="text-xl mb-8">
              Connect with neighbors, share skills, and build a stronger
              community
            </p>
            <Link to="/create" className="inline-flex items-center bg-white text-indigo-700 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors">
              <PlusIcon className="h-5 w-5 mr-2" />
              Create a Help Request
            </Link>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Type Filter Tabs */}
        <div className="flex border-b mb-8">
          <button 
            onClick={() => setSelectedType('NEED')}
            className={`px-8 py-4 font-bold text-lg border-b-4 transition-all ${selectedType === 'NEED' ? 'border-indigo-600 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            Neighbors Needing Help
          </button>
          <button 
            onClick={() => setSelectedType('OFFER')}
            className={`px-8 py-4 font-bold text-lg border-b-4 transition-all ${selectedType === 'OFFER' ? 'border-green-600 text-green-700 bg-green-50' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            Service Offers
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold">
            {selectedType === 'NEED' ? 'Recent Help Requests' : 'Available Services & Offers'}
          </h2>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setSelectedStatus('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedStatus === '' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            >
              All
            </button>
            <button 
              onClick={() => setSelectedStatus('open')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedStatus === 'open' ? 'bg-green-600 text-white shadow-md' : 'bg-white text-green-600 border border-green-200 hover:bg-green-50'}`}
            >
              Open
            </button>
            <button 
              onClick={() => setSelectedStatus('in-progress')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedStatus === 'in-progress' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-blue-600 border border-blue-200 hover:bg-blue-50'}`}
            >
              In Progress
            </button>
            <button 
              onClick={() => setSelectedStatus('completed')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedStatus === 'completed' ? 'bg-gray-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            >
              Completed
            </button>
          </div>
        </div>
        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-grow">
            <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input type="text" placeholder="Search requests..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
          <div className="relative md:w-64">
            <FilterIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <select className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(category => <option key={category} value={category}>
                  {category}
                </option>)}
            </select>
          </div>
        </div>
        {/* Request Cards */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-700 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading requests...</p>
          </div>
        ) : requests.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map(request => <RequestCard key={request.id} request={request} />)}
          </div> : <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No help requests found matching your criteria.
            </p>
            <Link to="/create" className="mt-4 inline-flex items-center text-indigo-600 hover:text-indigo-800">
              <PlusIcon className="h-5 w-5 mr-1" />
              Create a new request
            </Link>
          </div>}
      </section>
      {/* How It Works Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-700 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Create a Request</h3>
              <p className="text-gray-600">
                Post your request for help with a detailed description of what
                you need assistance with.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-700 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Connect with Neighbors
              </h3>
              <p className="text-gray-600">
                Neighbors in your area will see your request and reach out if
                they can help.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-700 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Build Community</h3>
              <p className="text-gray-600">
                Complete the exchange of help and strengthen community bonds
                through mutual support.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default HomePage;