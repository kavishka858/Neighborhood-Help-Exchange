import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getRequestById, addResponse, users } from '../utils/mockData';
import { ClockIcon, MapPinIcon, TagIcon, UserIcon, CheckCircleIcon, XCircleIcon, SendIcon, AlertCircleIcon } from 'lucide-react';
const RequestDetailsPage = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const [request, setRequest] = useState(id ? getRequestById(id) : undefined);
  const [responseText, setResponseText] = useState('');
  const [error, setError] = useState('');
  // In a real app, this would come from authentication context
  const currentUser = users[0];
  useEffect(() => {
    if (id) {
      const foundRequest = getRequestById(id);
      if (foundRequest) {
        setRequest(foundRequest);
      } else {
        // Request not found, redirect to home
        navigate('/');
      }
    }
  }, [id, navigate]);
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
  const handleSubmitResponse = () => {
    if (!responseText.trim()) {
      setError('Please enter a message');
      return;
    }
    if (responseText.length < 10) {
      setError('Message is too short. Please provide more details.');
      return;
    }
    // In a real app, this would make an API call
    addResponse(request.id, {
      requestId: request.id,
      userId: currentUser.id,
      user: currentUser,
      message: responseText
    });
    // Update the local state to show the new response
    setRequest(getRequestById(request.id));
    // Clear the form
    setResponseText('');
    setError('');
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  const isOwner = request.userId === currentUser.id;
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
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[request.status]}`}>
                {request.status === 'in-progress' ? 'In Progress' : request.status.charAt(0).toUpperCase() + request.status.slice(1)}
              </span>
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
                    </div>
                  </div>
                </div>) : <div className="p-6 text-center text-gray-500">
                No responses yet. Be the first to respond!
              </div>}
          </div>
        </div>
        {/* Add response form */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold">Offer Your Help</h2>
          </div>
          <div className="p-6">
            {isOwner ? <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-4">
                <p className="text-yellow-800 flex items-center">
                  <AlertCircleIcon className="h-5 w-5 mr-2" />
                  This is your own request. You can't respond to it.
                </p>
              </div> : <>
                <div className="mb-4">
                  <label htmlFor="response" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Message
                  </label>
                  <textarea id="response" rows={4} className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${error ? 'border-red-500' : 'border-gray-300'}`} placeholder="Explain how you can help with this request..." value={responseText} onChange={e => {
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
                    Send Response
                  </button>
                </div>
              </>}
          </div>
        </div>
      </div>
    </div>;
};
export default RequestDetailsPage;