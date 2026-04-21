import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { InboxIcon, CheckCircleIcon, ClockIcon, PlusIcon, MessageCircleIcon, TrashIcon, PencilIcon } from 'lucide-react';
const MyRequestsPage = () => {
  // Get current user from localStorage
  const userStr = localStorage.getItem('user');
  const currentUser = userStr ? JSON.parse(userStr) : null;
  const navigate = useNavigate();

  const [userRequests, setUserRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  React.useEffect(() => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }

    const fetchUserRequests = async () => {
      setLoading(true);
      try {
        const data = await api.get(`/requests?userId=${currentUser.id}`);
        setUserRequests(data);
      } catch (error) {
        console.error('Failed to fetch user requests:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserRequests();
  }, [currentUser, navigate]);

  const filteredRequests = activeFilter === 'all' ? userRequests : userRequests.filter(request => request.status === activeFilter);
  const requestCounts = {
    all: userRequests.length,
    open: userRequests.filter(r => r.status === 'open').length,
    'in-progress': userRequests.filter(r => r.status === 'in-progress').length,
    completed: userRequests.filter(r => r.status === 'completed').length
  };
  const handleDeleteRequest = async (id: string) => {
    // In a real app, this would make an API call to delete the request
    alert(`Delete functionality would be implemented here.`);
  };
  return <div className="bg-gray-50 min-h-screen w-full py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              My Help Requests
            </h1>
            <p className="mt-1 text-gray-600">
              Manage all the help requests you've created
            </p>
          </div>
          <Link to="/create" className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <PlusIcon className="h-5 w-5 mr-2" />
            Create New Request
          </Link>
        </div>
        {/* Filter tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex flex-wrap border-b">
            <button className={`px-6 py-3 text-sm font-medium ${activeFilter === 'all' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveFilter('all')}>
              All Requests ({requestCounts.all})
            </button>
            <button className={`px-6 py-3 text-sm font-medium ${activeFilter === 'open' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveFilter('open')}>
              Open ({requestCounts.open})
            </button>
            <button className={`px-6 py-3 text-sm font-medium ${activeFilter === 'in-progress' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveFilter('in-progress')}>
              In Progress ({requestCounts['in-progress']})
            </button>
            <button className={`px-6 py-3 text-sm font-medium ${activeFilter === 'completed' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveFilter('completed')}>
              Completed ({requestCounts.completed})
            </button>
          </div>
        </div>
        {/* Requests list */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-700 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading your requests...</p>
          </div>
        ) : filteredRequests.length > 0 ? <div className="bg-white rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {filteredRequests.map(request => {
            const formattedDate = new Date(request.createdAt).toLocaleDateString();
            let statusIcon;
            let statusColor;
            switch (request.status) {
              case 'open':
                statusIcon = <InboxIcon className="h-5 w-5" />;
                statusColor = 'text-green-600';
                break;
              case 'in-progress':
                statusIcon = <ClockIcon className="h-5 w-5" />;
                statusColor = 'text-blue-600';
                break;
              case 'completed':
                statusIcon = <CheckCircleIcon className="h-5 w-5" />;
                statusColor = 'text-gray-600';
                break;
            }
            return <li key={request.id} className="p-4 hover:bg-gray-50">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div className="mb-2 sm:mb-0">
                        <Link to={`/request/${request.id}`} className="text-lg font-medium text-indigo-600 hover:text-indigo-800">
                          {request.title}
                        </Link>
                        <div className="mt-1 flex items-center text-sm text-gray-500">
                          <span className="mr-2">{request.category}</span>
                          <span>•</span>
                          <span className="mx-2">{formattedDate}</span>
                          <span>•</span>
                          <span className={`mx-2 flex items-center ${statusColor}`}>
                            {statusIcon}
                            <span className="ml-1">
                              {request.status === 'in-progress' ? 'In Progress' : request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link to={`/request/${request.id}`} className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm rounded-md text-gray-700 bg-white hover:bg-gray-50">
                          <MessageCircleIcon className="h-4 w-4 mr-1" />
                          {request.responses.length}{' '}
                          {request.responses.length === 1 ? 'Response' : 'Responses'}
                        </Link>
                        <Link to={`/request/${request.id}`} className="inline-flex items-center px-3 py-1 border border-indigo-600 text-sm rounded-md text-indigo-600 bg-white hover:bg-indigo-50">
                          <PencilIcon className="h-4 w-4 mr-1" />
                          Edit
                        </Link>
                        <button onClick={() => handleDeleteRequest(request.id)} className="inline-flex items-center px-3 py-1 border border-red-600 text-sm rounded-md text-red-600 bg-white hover:bg-red-50">
                          <TrashIcon className="h-4 w-4 mr-1" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </li>;
          })}
            </ul>
          </div> : <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <InboxIcon className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              No requests found
            </h3>
            <p className="text-gray-500 mb-4">
              {activeFilter === 'all' ? "You haven't created any help requests yet." : `You don't have any ${activeFilter} requests.`}
            </p>
            {activeFilter !== 'all' ? <button onClick={() => setActiveFilter('all')} className="text-indigo-600 hover:text-indigo-800 font-medium">
                View all requests
              </button> : <Link to="/create" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                <PlusIcon className="h-5 w-5 mr-2" />
                Create Your First Request
              </Link>}
          </div>}
      </div>
    </div>;
};
export default MyRequestsPage;