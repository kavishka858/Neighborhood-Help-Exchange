// Mock data for the application
import { v4 as uuidv4 } from 'uuid';
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  userType?: 'regular' | 'worker';
  skills?: string[];
}
export interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  userId: string;
  user: User;
  createdAt: string;
  type: 'NEED' | 'OFFER';
  status: 'open' | 'in-progress' | 'completed';
  responses: Response[];
}
export interface Response {
  id: string;
  requestId: string;
  userId: string;
  user: User;
  message: string;
  createdAt: string;
}
// Mock users
export const users: User[] = [{
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://randomuser.me/api/portraits/men/1.jpg'
}, {
  id: '2',
  name: 'Jane Smith',
  email: 'jane@example.com',
  avatar: 'https://randomuser.me/api/portraits/women/2.jpg'
}, {
  id: '3',
  name: 'Mike Johnson',
  email: 'mike@example.com',
  avatar: 'https://randomuser.me/api/portraits/men/3.jpg'
}, {
  id: '4',
  name: 'Sarah Williams',
  email: 'sarah@example.com',
  avatar: 'https://randomuser.me/api/portraits/women/4.jpg'
}];
// Categories for help requests
export const categories = ['Home Repair', 'Yard Work', 'Pet Care', 'Technology Help', 'Transportation', 'Errands', 'Childcare', 'Tutoring', 'Cooking/Meals', 'Other'];
// Mock help requests
export const helpRequests: HelpRequest[] = [{
  id: '1',
  title: 'Need help moving furniture',
  description: 'I need help moving a couch and bookshelf from my living room to the basement. Should take about 30 minutes with two people.',
  category: 'Home Repair',
  location: 'Maple Street, 10001',
  userId: '1',
  user: users[0],
  createdAt: '2023-09-15T10:30:00Z',
  status: 'open',
  responses: [{
    id: '101',
    requestId: '1',
    userId: '3',
    user: users[2],
    message: 'I can help you with this on Saturday afternoon if that works for you.',
    createdAt: '2023-09-15T14:25:00Z'
  }]
}, {
  id: '2',
  title: 'Lawn mowing help needed',
  description: 'Looking for someone to mow my lawn this weekend. I have the equipment, just need the help as I am recovering from surgery.',
  category: 'Yard Work',
  location: 'Oak Avenue, 10002',
  userId: '2',
  user: users[1],
  createdAt: '2023-09-14T15:45:00Z',
  status: 'in-progress',
  responses: [{
    id: '102',
    requestId: '2',
    userId: '1',
    user: users[0],
    message: 'I can help on Sunday morning around 9 AM. Would that work?',
    createdAt: '2023-09-14T18:30:00Z'
  }, {
    id: '103',
    requestId: '2',
    userId: '2',
    user: users[1],
    message: 'Sunday at 9 works perfectly. Thank you so much!',
    createdAt: '2023-09-14T19:15:00Z'
  }]
}, {
  id: '3',
  title: 'Need help setting up new laptop',
  description: "I just got a new laptop and need help transferring files and setting up basic programs. I'm not very tech-savvy.",
  category: 'Technology Help',
  location: 'Pine Road, 10003',
  userId: '4',
  user: 'users[3]',
  createdAt: '2023-09-13T09:20:00Z',
  status: 'open',
  responses: []
}, {
  id: '4',
  title: 'Dog walking assistance',
  description: "Looking for someone who can walk my dog for the next three days while I'm away on a business trip. Medium-sized friendly dog who loves walks.",
  category: 'Pet Care',
  location: 'Cedar Lane, 10001',
  userId: '3',
  user: 'users[2]',
  createdAt: '2023-09-12T16:10:00Z',
  status: 'completed',
  responses: [{
    id: '104',
    requestId: '4',
    userId: '4',
    user: users[3],
    message: 'I love dogs and would be happy to help! Please share details about walking times.',
    createdAt: '2023-09-12T17:05:00Z'
  }, {
    id: '105',
    requestId: '4',
    userId: '3',
    user: users[2],
    message: 'Thanks! Morning around 8 AM and evening around 6 PM would be perfect.',
    createdAt: '2023-09-12T17:30:00Z'
  }, {
    id: '106',
    requestId: '4',
    userId: '4',
    user: 'users[3]',
    message: "That works for me. I'll stop by today to get the key and meet your dog.",
    createdAt: '2023-09-12T17:45:00Z'
  }]
}, {
  id: '5',
  title: 'Grocery shopping help',
  description: 'I am an elderly person who needs help with weekly grocery shopping. Looking for someone who can pick up my groceries once a week.',
  category: 'Errands',
  location: 'Birch Street, 10002',
  userId: '1',
  user: users[0],
  createdAt: '2023-09-11T11:25:00Z',
  status: 'open',
  responses: [{
    id: '107',
    requestId: '5',
    userId: '2',
    user: users[1],
    message: 'I go grocery shopping every Monday. I would be happy to pick up your items as well.',
    createdAt: '2023-09-11T13:40:00Z'
  }]
}];
// Helper functions for managing data
export const getRequestById = (id: string): HelpRequest | undefined => {
  return helpRequests.find(request => request.id === id);
};
export const getRequestsByUserId = (userId: string): HelpRequest[] => {
  return helpRequests.filter(request => request.userId === userId);
};
export const createRequest = (request: Omit<HelpRequest, 'id' | 'createdAt' | 'responses'>) => {
  const newRequest: HelpRequest = {
    ...request,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    responses: []
  };
  helpRequests.push(newRequest);
  return newRequest;
};
export const addResponse = (requestId: string, response: Omit<Response, 'id' | 'createdAt'>) => {
  const request = getRequestById(requestId);
  if (!request) return null;
  const newResponse: Response = {
    ...response,
    id: uuidv4(),
    createdAt: new Date().toISOString()
  };
  request.responses.push(newResponse);
  return newResponse;
};