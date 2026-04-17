import React, { useState } from 'react';
import { users, helpRequests } from '../utils/mockData';
import { Mail, Award, Users, MessageSquare, ExternalLink, Edit2, Save, X } from 'lucide-react';
import '../styles/people.css';

export default function PeoplePage() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(null);

  // Calculate user statistics
  const getUserStats = (userId: string) => {
    const userRequests = helpRequests.filter(r => r.userId === userId);
    const userResponses = helpRequests.reduce((sum, req) => {
      return sum + req.responses.filter(r => r.userId === userId).length;
    }, 0);
    
    return {
      requestsCreated: userRequests.length,
      responsesGiven: userResponses,
      completedTasks: userRequests.filter(r => r.status === 'completed').length
    };
  };

  const handleEdit = () => {
    setEditedUser({ ...selectedUser });
    setIsEditing(true);
  };

  const handleSave = () => {
    setSelectedUser(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedUser(null);
  };

  const handleInputChange = (field, value) => {
    setEditedUser(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="people-container">
      <div className="people-header">
        <h1>Community Members</h1>
        <p>Meet the people making our community great</p>
      </div>

      <div className="people-content">
        {/* People Grid */}
        <div className="people-grid">
          {users.map((user) => {
            const stats = getUserStats(user.id);
            return (
              <div 
                key={user.id} 
                className={`person-card ${selectedUser?.id === user.id ? 'selected' : ''}`}
                onClick={() => setSelectedUser(user)}
              >
                <div className="person-avatar">
                  <img src={user.avatar} alt={user.name} />
                </div>
                <div className="person-basic">
                  <h3>{user.name}</h3>
                  <p className="person-email">{user.email}</p>
                </div>
                <div className="person-stats-mini">
                  <div className="stat-mini">
                    <span className="stat-icon">📋</span>
                    <span>{stats.requestsCreated}</span>
                  </div>
                  <div className="stat-mini">
                    <span className="stat-icon">💬</span>
                    <span>{stats.responsesGiven}</span>
                  </div>
                  <div className="stat-mini">
                    <span className="stat-icon">✓</span>
                    <span>{stats.completedTasks}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed View */}
        {selectedUser && (
          <div className="person-details-panel">
            <button className="close-btn" onClick={() => setSelectedUser(null)}>×</button>
            
            {isEditing ? (
              // Edit Mode
              <div className="edit-mode">
                <h2 className="edit-title">Edit User Details</h2>
                
                <div className="edit-form">
                  <div className="form-group">
                    <label>Name</label>
                    <input 
                      type="text" 
                      value={editedUser?.name || ''}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input 
                      type="email" 
                      value={editedUser?.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Skills (comma separated)</label>
                    <textarea 
                      value={editedUser?.skills?.join(', ') || ''}
                      onChange={(e) => handleInputChange('skills', e.target.value.split(',').map(s => s.trim()))}
                      className="form-textarea"
                      rows={3}
                    />
                  </div>

                  <div className="form-group">
                    <label>User Type</label>
                    <select 
                      value={editedUser?.userType || 'regular'}
                      onChange={(e) => handleInputChange('userType', e.target.value)}
                      className="form-select"
                    >
                      <option value="regular">Regular User</option>
                      <option value="worker">Skilled Worker</option>
                    </select>
                  </div>

                  <div className="edit-actions">
                    <button onClick={handleSave} className="btn-save">
                      <Save size={18} />
                      Save Changes
                    </button>
                    <button onClick={handleCancel} className="btn-cancel">
                      <X size={18} />
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // View Mode
              <div>
                <div className="detail-header">
                  <img src={selectedUser.avatar} alt={selectedUser.name} className="detail-avatar" />
                  <div className="detail-info">
                    <h2>{selectedUser.name}</h2>
                    <p className="detail-email">{selectedUser.email}</p>
                    {selectedUser.userType && (
                      <span className="user-type-badge">{selectedUser.userType === 'worker' ? '👷 Skilled Worker' : '👤 Regular User'}</span>
                    )}
                  </div>
                  <button className="btn-edit" onClick={handleEdit}>
                    <Edit2 size={18} />
                    Edit
                  </button>
                </div>

                {(() => {
                  const stats = getUserStats(selectedUser.id);
                  const userRequests = helpRequests.filter(r => r.userId === selectedUser.id);
                  
                  return (
                    <>
                      {/* Statistics Cards */}
                      <div className="detail-stats">
                        <div className="detail-stat">
                          <Users size={20} />
                          <div>
                            <h4>Requests Created</h4>
                            <p>{stats.requestsCreated}</p>
                          </div>
                        </div>
                        <div className="detail-stat">
                          <MessageSquare size={20} />
                          <div>
                            <h4>Responses Given</h4>
                            <p>{stats.responsesGiven}</p>
                          </div>
                        </div>
                        <div className="detail-stat">
                          <Award size={20} />
                          <div>
                            <h4>Tasks Completed</h4>
                            <p>{stats.completedTasks}</p>
                          </div>
                        </div>
                      </div>

                      {/* User's Active Requests */}
                      {userRequests.length > 0 && (
                        <div className="detail-section">
                          <h3>Active Requests</h3>
                          <div className="requests-list">
                            {userRequests.map((req) => (
                              <div key={req.id} className="request-item">
                                <div className="request-info">
                                  <h4>{req.title}</h4>
                                  <p className="request-category">{req.category}</p>
                                  <p className="request-description">{req.description.substring(0, 100)}...</p>
                                </div>
                                <div className="request-status">
                                  <span className={`status-badge ${req.status}`}>
                                    {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                                  </span>
                                  <span className="request-date">
                                    {new Date(req.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* User's Responses */}
                      {(() => {
                        const userResponses = [];
                        helpRequests.forEach(req => {
                          req.responses.forEach(resp => {
                            if (resp.userId === selectedUser.id) {
                              userResponses.push({ ...resp, requestTitle: req.title });
                            }
                          });
                        });
                        
                        return userResponses.length > 0 && (
                          <div className="detail-section">
                            <h3>Recent Responses</h3>
                            <div className="responses-list">
                              {userResponses.slice(0, 3).map((resp) => (
                                <div key={resp.id} className="response-item">
                                  <p className="response-message">"{resp.message}"</p>
                                  <p className="response-request">For: {resp.requestTitle}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
