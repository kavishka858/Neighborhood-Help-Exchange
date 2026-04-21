import React from 'react';
import { Link } from 'react-router-dom';
import { HelpRequest } from '../utils/mockData';
import { ClockIcon, MapPinIcon, TagIcon } from 'lucide-react';
interface RequestCardProps {
  request: HelpRequest;
}
const statusColors = {
  open: 'bg-green-100 text-green-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  completed: 'bg-gray-100 text-gray-800'
};
const RequestCard: React.FC<RequestCardProps> = ({
  request
}) => {
  const {
    id,
    title,
    description,
    category,
    location,
    createdAt,
    status,
    responses,
    type
  } = request;
  const formattedDate = new Date(createdAt).toLocaleDateString();
  return <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border-t-4 border-indigo-500">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <div className="flex flex-col items-end gap-2">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${type === 'OFFER' ? 'bg-green-600 text-white' : 'bg-indigo-600 text-white'}`}>
              {type === 'OFFER' ? 'Service Offer' : 'Help Request'}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
              {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
          </div>
        </div>
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <TagIcon className="h-4 w-4 mr-1" />
            {category}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <MapPinIcon className="h-4 w-4 mr-1" />
            {location}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <ClockIcon className="h-4 w-4 mr-1" />
            {formattedDate}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img src={request.user.avatar} alt={request.user.name} className="h-8 w-8 rounded-full mr-2" />
            <span className="text-sm text-gray-700">{request.user.name}</span>
          </div>
          <div className="text-sm text-gray-500">
            {responses.length}{' '}
            {responses.length === 1 ? 'response' : 'responses'}
          </div>
        </div>
        <Link to={`/request/${id}`} className="mt-4 block w-full text-center py-2 px-4 border border-indigo-600 rounded-md text-indigo-600 hover:bg-indigo-50 transition-colors">
          View Details
        </Link>
      </div>
    </div>;
};
export default RequestCard;