import React, { useState } from 'react';
import api from '../utils/api';
import { Award, Users, MessageSquare, Edit2, Save, X } from 'lucide-react';
import '../styles/people.css';

export default function PeoplePage() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(null);

  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [userRequests, setUserRequests] = useState<any[]>([]);

  React.useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await api.get('/users');
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  React.useEffect(() => {
    if (selectedUser) {
      const fetchUserDetails = async () => {
        try {
          const statsData = await api.get(`/users/${selectedUser.id}/stats`);
          setStats(statsData);
          const requestsData = await api.get(`/requests?userId=${selectedUser.id}`);
          setUserRequests(requestsData);
        } catch (error) {
          console.error('Failed to fetch user details:', error);
        }
      };
      fetchUserDetails();
    }
  }, [selectedUser]);

  const handleEdit = () => {
    setEditedUser({ ...selectedUser });
    setIsEditing(true);
  };

  const handleSave = async () => {
    // In a real app, this would be an API call to update the user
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
          {loading ? (
            <div className="loading-spinner">Loading members...</div>
          ) : users.map((user) => {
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
                <div className="person-type">
                  {user.userType === 'worker' ? '👷 Skilled Worker' : '👤 Neighborhood Help'}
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

                      {/* Statistics Cards */}
                      {stats && (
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
                      )}

                      {/* User's Active Requests */}
                      {userRequests.length > 0 && (
                        <div className="detail-section">
                          <h3>Recent Activity</h3>
                          <div className="requests-list">
                            {userRequests.map((req) => (
                              <div key={req.id} className="request-item">
                                <div className="request-info">
                                  <h4>{req.title}</h4>
                                  <p className="request-category">{req.category}</p>
                                </div>
                                <div className="request-status">
                                  <span className={`status-badge ${req.status}`}>
                                    {req.status}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
