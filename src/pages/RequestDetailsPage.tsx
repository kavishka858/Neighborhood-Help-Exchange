import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { ClockIcon, MapPinIcon, TagIcon, SendIcon, AlertCircleIcon, CheckCircle } from 'lucide-react';
const RequestDetailsPage = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const [request, setRequest] = useState<any>(null);
  const [responseText, setResponseText] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Get current user from localStorage
  const userStr = localStorage.getItem('user');
  const currentUser = userStr ? JSON.parse(userStr) : null;

  const fetchRequest = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await api.get(`/requests/${id}`);
      setRequest(data);
    } catch (error) {
      console.error('Failed to fetch request:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, [id]);
  if (loading) {
    return <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-700"></div>
      </div>;
  }

  if (!request) {
    return <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Request Not Found</h2>
          <p className="text-gray-600 mb-4">
            The help request you're looking for doesn't exist or has been
            removed.
          </p>
          <Link to="/" className="text-indigo-600 hover:text-indigo-800">
            Back to Home
          </Link>
        </div>
      </div>;
  }
  const handleSubmitResponse = async () => {
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    if (!responseText.trim()) {
      setError('Please enter a message');
      return;
    }
    if (responseText.length < 10) {
      setError('Message is too short. Please provide more details.');
      return;
    }

    try {
      await api.post(`/requests/${request.id}/responses`, {
        userId: currentUser.id,
        message: responseText
      });
      // Refresh the request details to show the new response
      fetchRequest();
      // Clear the form
      setResponseText('');
      setError('');
    } catch (error) {
      console.error('Failed to post response:', error);
      setError('Failed to send response. Please try again.');
    }
  };

  const handleUpdateStatus = async (newStatus: string, responseId?: string) => {
    try {
      await api.patch(`/requests/${request.id}`, {
        status: newStatus,
        acceptedResponseId: responseId
      });
      fetchRequest();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  const isOwner = currentUser && request.userId === currentUser.id;
  const statusColors = {
    open: 'bg-green-100 text-green-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-gray-100 text-gray-800'
  };
  return <div className="bg-gray-50 min-h-screen w-full py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link to="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6">
          <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to all requests
        </Link>
        {/* Request details card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {request.title}
              </h1>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[request.status]}`}>
                  {request.status === 'in-progress' ? 'In Progress' : request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
                {isOwner && request.status === 'in-progress' && (
                  <button 
                    onClick={() => handleUpdateStatus('completed')}
                    className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors font-bold uppercase"
                  >
                    Mark as Completed
                  </button>
                )}
              </div>
            </div>
            <p className="text-gray-700 mb-6 whitespace-pre-line">
              {request.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center text-gray-600">
                <TagIcon className="h-5 w-5 mr-2 text-indigo-500" />
                <span>{request.category}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <MapPinIcon className="h-5 w-5 mr-2 text-indigo-500" />
                <span>{request.location}</span>
              </div>
              <div className="flex items-center text-gray-600">
                <ClockIcon className="h-5 w-5 mr-2 text-indigo-500" />
                <span>{formatDate(request.createdAt)}</span>
              </div>
            </div>
            <div className="flex items-center border-t pt-4">
              <img src={request.user.avatar} alt={request.user.name} className="h-10 w-10 rounded-full mr-3" />
              <div>
                <p className="font-medium">{request.user.name}</p>
                <p className="text-sm text-gray-500">Posted by</p>
              </div>
            </div>
          </div>
        </div>
        {/* Responses section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">
              Responses ({request.responses.length})
            </h2>
          </div>
          <div className="divide-y">
            {request.responses.length > 0 ? request.responses.map(response => <div key={response.id} className="p-6">
                  <div className="flex items-start">
                    <img src={response.user.avatar} alt={response.user.name} className="h-10 w-10 rounded-full mr-3" />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <h3 className="font-medium">{response.user.name}</h3>
                        <span className="text-sm text-gray-500">
                          {formatDate(response.createdAt)}
                        </span>
                      </div>
                      <p className="text-gray-700 whitespace-pre-line">
                        {response.message}
                      </p>
                      
                      {isOwner && request.status === 'open' && (
                        <div className="mt-4">
                          <button 
                            onClick={() => handleUpdateStatus('in-progress', response.id)}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                          >
                            Accept This Help
                          </button>
                        </div>
                      )}

                      {request.acceptedResponseId === response.id && (
                        <div className="mt-4 bg-green-50 text-green-700 px-3 py-2 rounded-md border border-green-100 flex items-center text-sm font-bold">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Accepted Help
                        </div>
                      )}
                    </div>
                  </div>
                </div>) : <div className="p-6 text-center text-gray-500">
                No responses yet. Be the first to respond!
              </div>}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">
              {isOwner ? 'Add a Comment / Update' : 'Offer Your Help'}
            </h2>
          </div>
          <div className="p-6">
            {!currentUser ? (
              <div className="bg-indigo-50 border border-indigo-200 rounded-md p-4 text-center">
                <p className="text-indigo-800 mb-4">You need to be logged in to respond.</p>
                <Link to="/auth" className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700">
                  Login or Register
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <label htmlFor="response" className="block text-sm font-medium text-gray-700 mb-1">
                    {isOwner ? 'Your Update' : 'Your Message'}
                  </label>
                  <textarea id="response" rows={4} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${error ? 'border-red-500' : 'border-gray-300'}`} placeholder={isOwner ? "Add more details or an update to your request..." : "Explain how you can help with this request..."} value={responseText} onChange={e => {
                setResponseText(e.target.value);
                if (error) setError('');
              }}></textarea>
                  {error && <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircleIcon className="h-4 w-4 mr-1" />
                      {error}
                    </p>}
                </div>
                <div className="flex justify-end">
                  <button type="button" onClick={handleSubmitResponse} className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    <SendIcon className="h-4 w-4 mr-2" />
                    {isOwner ? 'Post Update' : 'Send Response'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>;
};
export default RequestDetailsPage;