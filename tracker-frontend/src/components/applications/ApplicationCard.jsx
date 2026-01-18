// src/components/applications/ApplicationCard.jsx
import React from 'react';

const ApplicationCard = ({ application, onStatusUpdate, onViewDetails }) => {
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

  const statuses = [
    'APPLIED',
    'SHORTLISTED',
    'OA_PENDING',
    'INTERVIEW_SCHEDULED',
    'SELECTED',
    'REJECTED',
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4 flex-1">
          {application.companyLogo && (
            <img
              src={application.companyLogo}
              alt={application.companyName}
              className="w-16 h-16 rounded-lg object-cover"
            />
          )}
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">
              {application.companyName}
            </h3>
            <p className="text-gray-600 font-medium">{application.position}</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <span className="flex items-center">
                <span className="mr-1">📅</span>
                Applied: {application.appliedDate}
              </span>
              <span className="flex items-center">
                <span className="mr-1">📊</span>
                Type: {application.applicationType}
              </span>
              {application.deadlineDate && (
                <span className="flex items-center text-red-600">
                  <span className="mr-1">⏰</span>
                  Deadline: {application.deadlineDate}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="text-right space-y-2">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
              application.status
            )}`}
          >
            {application.status.replace('_', ' ')}
          </span>
          <p className="text-xs text-gray-500">
            {application.completedRounds}/{application.totalRounds} Rounds
          </p>
          <select
            value={application.status}
            onChange={(e) => onStatusUpdate(application.id, e.target.value)}
            className="mt-2 text-xs border border-gray-300 rounded px-2 py-1 w-full"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status.replace('_', ' ')}
              </option>
            ))}
          </select>
          <button
            onClick={() => onViewDetails(application)}
            className="w-full mt-2 text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;