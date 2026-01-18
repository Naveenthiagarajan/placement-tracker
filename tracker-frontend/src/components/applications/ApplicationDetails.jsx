// src/components/applications/ApplicationDetails.jsx
import React from 'react';

const ApplicationDetails = ({ application, onClose }) => {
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-4">
            {application.companyLogo && (
              <img
                src={application.companyLogo}
                alt={application.companyName}
                className="w-20 h-20 rounded-lg"
              />
            )}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {application.companyName}
              </h2>
              <p className="text-gray-600 text-lg">{application.position}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Status</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                application.status
              )}`}
            >
              {application.status.replace('_', ' ')}
            </span>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Application Type</p>
            <p className="text-lg font-semibold text-gray-900">
              {application.applicationType}
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Applied Date</p>
            <p className="text-lg font-semibold text-gray-900">
              {application.appliedDate}
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Deadline</p>
            <p className="text-lg font-semibold text-gray-900">
              {application.deadlineDate || 'Not specified'}
            </p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Interview Progress
          </h3>
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                style={{
                  width: `${
                    application.totalRounds
                      ? (application.completedRounds /
                          application.totalRounds) *
                        100
                      : 0
                  }%`,
                }}
              ></div>
            </div>
            <span className="text-sm font-semibold text-gray-700">
              {application.completedRounds}/{application.totalRounds} Rounds
            </span>
          </div>
          {application.currentRound && (
            <p className="text-sm text-gray-600 mt-2">
              Current Round: <strong>{application.currentRound}</strong>
            </p>
          )}
        </div>

        {application.notes && (
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Notes</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-gray-700">{application.notes}</p>
            </div>
          </div>
        )}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            💡 <strong>Tip:</strong> Keep your application status updated to
            track your progress effectively!
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;