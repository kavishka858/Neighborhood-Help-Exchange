import React from 'react';
import { helpRequests, users } from '../utils/mockData';
import { TrendingUp, Users, AlertCircle, CheckCircle } from 'lucide-react';
import '../styles/dashboard.css';

export default function DashboardPage() {
  // Calculate statistics
  const totalRequests = helpRequests.length;
  const openRequests = helpRequests.filter(r => r.status === 'open').length;
  const inProgressRequests = helpRequests.filter(r => r.status === 'in-progress').length;
  const completedRequests = helpRequests.filter(r => r.status === 'completed').length;
  const totalUsers = users.length;
  const totalResponses = helpRequests.reduce((sum, req) => sum + req.responses.length, 0);

  // Category breakdown
  const categoryBreakdown = helpRequests.reduce((acc: Record<string, number>, req) => {
    acc[req.category] = (acc[req.category] || 0) + 1;
    return acc;
  }, {});

  const topCategories = Object.entries(categoryBreakdown)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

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
            {topCategories.map(([category, count]) => (
              <div key={category} className="category-item">
                <span className="category-name">{category}</span>
                <span className="category-count">{count}</span>
              </div>
            ))}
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
            <h4>Avg Responses per Request</h4>
            <p className="engagement-value">{(totalResponses / totalRequests).toFixed(1)}</p>
            <span className="engagement-desc">Community engagement</span>
          </div>
          <div className="engagement-item">
            <h4>Response Rate</h4>
            <p className="engagement-value">{((totalResponses / totalRequests) * 100).toFixed(0)}%</p>
            <span className="engagement-desc">Of requests have responses</span>
          </div>
          <div className="engagement-item">
            <h4>Completion Rate</h4>
            <p className="engagement-value">{((completedRequests / totalRequests) * 100).toFixed(0)}%</p>
            <span className="engagement-desc">Of requests completed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
