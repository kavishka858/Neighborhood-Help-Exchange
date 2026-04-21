import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { TrendingUp, Users, AlertCircle, CheckCircle } from 'lucide-react';
import '../styles/dashboard.css';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.get('/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return (
      <div className="dashboard-container flex justify-center items-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-700"></div>
      </div>
    );
  }

  const {
    totalUsers,
    totalRequests,
    openRequests,
    inProgressRequests,
    completedRequests,
    totalResponses,
    categoryBreakdown
  } = stats;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Community Help Network Overview</p>
      </div>

      {/* Key Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon metric-icon-users">
            <Users size={24} />
          </div>
          <div className="metric-content">
            <h3>Total Users</h3>
            <p className="metric-value">{totalUsers}</p>
            <span className="metric-label">Active Members</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon metric-icon-requests">
            <AlertCircle size={24} />
          </div>
          <div className="metric-content">
            <h3>Total Requests</h3>
            <p className="metric-value">{totalRequests}</p>
            <span className="metric-label">Help Requests</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon metric-icon-open">
            <TrendingUp size={24} />
          </div>
          <div className="metric-content">
            <h3>Open Requests</h3>
            <p className="metric-value">{openRequests}</p>
            <span className="metric-label">Awaiting Response</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon metric-icon-completed">
            <CheckCircle size={24} />
          </div>
          <div className="metric-content">
            <h3>Completed</h3>
            <p className="metric-value">{completedRequests}</p>
            <span className="metric-label">Finished Tasks</span>
          </div>
        </div>
      </div>

      {/* Request Status Overview */}
      <div className="dashboard-row">
        <div className="dashboard-card">
          <h2>Request Status Overview</h2>
          <div className="status-overview">
            <div className="status-item">
              <div className="status-bar">
                <div className="status-fill open" style={{ width: `${(openRequests / totalRequests) * 100 || 0}%` }}></div>
              </div>
              <div className="status-label">
                <span>Open</span>
                <span className="status-count">{openRequests}</span>
              </div>
            </div>

            <div className="status-item">
              <div className="status-bar">
                <div className="status-fill in-progress" style={{ width: `${(inProgressRequests / totalRequests) * 100 || 0}%` }}></div>
              </div>
              <div className="status-label">
                <span>In Progress</span>
                <span className="status-count">{inProgressRequests}</span>
              </div>
            </div>

            <div className="status-item">
              <div className="status-bar">
                <div className="status-fill completed" style={{ width: `${(completedRequests / totalRequests) * 100 || 0}%` }}></div>
              </div>
              <div className="status-label">
                <span>Completed</span>
                <span className="status-count">{completedRequests}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Categories */}
        <div className="dashboard-card">
          <h2>Top Request Categories</h2>
          <div className="categories-list">
            {categoryBreakdown.slice(0, 5).map((cat: any) => (
              <div key={cat.name} className="category-item">
                <span className="category-name">{cat.name}</span>
                <span className="category-count">{cat.count}</span>
              </div>
            ))}
            {categoryBreakdown.length === 0 && <p className="text-gray-500 italic">No data available</p>}
          </div>
        </div>
      </div>

      {/* Engagement Metrics */}
      <div className="dashboard-card">
        <h2>Engagement Metrics</h2>
        <div className="engagement-grid">
          <div className="engagement-item">
            <h4>Total Responses</h4>
            <p className="engagement-value">{totalResponses}</p>
            <span className="engagement-desc">Community interactions</span>
          </div>
          <div className="engagement-item">
            <h4>Avg Responses / Request</h4>
            <p className="engagement-value">{totalRequests > 0 ? (totalResponses / totalRequests).toFixed(1) : 0}</p>
            <span className="engagement-desc">Community engagement</span>
          </div>
          <div className="engagement-item">
            <h4>Response Rate</h4>
            <p className="engagement-value">{totalRequests > 0 ? ((totalResponses / totalRequests) * 100).toFixed(0) : 0}%</p>
            <span className="engagement-desc">Of requests have responses</span>
          </div>
          <div className="engagement-item">
            <h4>Completion Rate</h4>
            <p className="engagement-value">{totalRequests > 0 ? ((completedRequests / totalRequests) * 100).toFixed(0) : 0}%</p>
            <span className="engagement-desc">Of requests completed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
