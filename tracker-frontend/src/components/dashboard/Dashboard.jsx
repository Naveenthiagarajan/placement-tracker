// src/components/dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import applicationService from '../../services/applicationService';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsData, appsData] = await Promise.all([
        applicationService.getDashboardStats(user.id),
        applicationService.getUserApplications(user.id),
      ]);
      setStats(statsData);
      setApplications(appsData.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Applications', value: stats?.totalApplications || 0, color: 'bg-blue-500', icon: '📝' },
    { label: 'Applied', value: stats?.appliedCount || 0, color: 'bg-yellow-500', icon: '📤' },
    { label: 'Shortlisted', value: stats?.shortlistedCount || 0, color: 'bg-purple-500', icon: '⭐' },
    { label: 'Interview Scheduled', value: stats?.interviewCount || 0, color: 'bg-orange-500', icon: '📅' },
    { label: 'Selected', value: stats?.selectedCount || 0, color: 'bg-green-500', icon: '✅' },
    { label: 'Rejected', value: stats?.rejectedCount || 0, color: 'bg-red-500', icon: '❌' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      APPLIED: 'bg-yellow-100 text-yellow-800',
      SHORTLISTED: 'bg-purple-100 text-purple-800',
      INTERVIEW_SCHEDULED: 'bg-orange-100 text-orange-800',
      SELECTED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.fullName}! 👋</h1>
        <p className="text-gray-600 mt-2">Here's your placement tracking overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Applications</h2>
        {applications.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No applications yet. Start applying to companies!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {app.companyLogo && (
                      <img src={app.companyLogo} alt={app.companyName} className="w-12 h-12 rounded-lg" />
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900">{app.companyName}</h3>
                      <p className="text-sm text-gray-600">{app.position}</p>
                      <p className="text-xs text-gray-500 mt-1">Applied: {app.appliedDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                      {app.status.replace('_', ' ')}
                    </span>
                    <p className="text-xs text-gray-500 mt-2">
                      {app.completedRounds}/{app.totalRounds} Rounds
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;