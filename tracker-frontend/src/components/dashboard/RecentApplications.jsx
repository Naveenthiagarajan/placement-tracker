// src/components/dashboard/RecentApplications.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const RecentApplications = ({ applications }) => {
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

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
        <Link
          to="/applications"
          className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
        >
          View All →
        </Link>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg mb-2">No applications yet</p>
          <Link
            to="/companies"
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            Start applying to companies →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {app.companyLogo && (
                    <img
                      src={app.companyLogo}
                      alt={app.companyName}
                      className="w-10 h-10 rounded-lg"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {app.companyName}
                    </h3>
                    <p className="text-sm text-gray-600">{app.position}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      app.status
                    )}`}
                  >
                    {app.status.replace('_', ' ')}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">
                    {app.appliedDate}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentApplications;