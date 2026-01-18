// src/components/applications/ApplicationList.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import applicationService from '../../services/applicationService';

const ApplicationList = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await applicationService.getUserApplications(user.id);
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      await applicationService.updateApplicationStatus(appId, newStatus);
      fetchApplications();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      APPLIED: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      SHORTLISTED: 'bg-purple-100 text-purple-800 border-purple-300',
      OA_PENDING: 'bg-blue-100 text-blue-800 border-blue-300',
      OA_COMPLETED: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      INTERVIEW_SCHEDULED: 'bg-orange-100 text-orange-800 border-orange-300',
      INTERVIEW_CLEARED: 'bg-cyan-100 text-cyan-800 border-cyan-300',
      SELECTED: 'bg-green-100 text-green-800 border-green-300',
      REJECTED: 'bg-red-100 text-red-800 border-red-300',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const statuses = ['APPLIED', 'SHORTLISTED', 'OA_PENDING', 'INTERVIEW_SCHEDULED', 'SELECTED', 'REJECTED'];

  const filteredApplications = filter === 'ALL' 
    ? applications 
    : applications.filter(app => app.status === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
        <p className="text-gray-600 mt-2">Track and manage all your job applications</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filter === 'ALL' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({applications.length})
          </button>
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.replace('_', ' ')} ({applications.filter(a => a.status === status).length})
            </button>
          ))}
        </div>
      </div>

      {/* Applications Grid */}
      {filteredApplications.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-500 text-lg">No applications found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredApplications.map((app) => (
            <div key={app.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  {app.companyLogo && (
                    <img src={app.companyLogo} alt={app.companyName} className="w-16 h-16 rounded-lg" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{app.companyName}</h3>
                    <p className="text-gray-600">{app.position}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>📅 Applied: {app.appliedDate}</span>
                      <span>📊 Type: {app.applicationType}</span>
                      {app.deadlineDate && <span>⏰ Deadline: {app.deadlineDate}</span>}
                    </div>
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(app.status)}`}>
                    {app.status.replace('_', ' ')}
                  </span>
                  <p className="text-xs text-gray-500">
                    {app.completedRounds}/{app.totalRounds} Rounds Completed
                  </p>
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusUpdate(app.id, e.target.value)}
                    className="mt-2 text-xs border border-gray-300 rounded px-2 py-1"
                  >
                    {statuses.map(status => (
                      <option key={status} value={status}>{status.replace('_', ' ')}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicationList;