// src/components/dashboard/StatsCard.jsx
import React from 'react';

const StatsCard = ({ label, value, icon, color, bgColor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          <p className="text-xs text-gray-500 mt-1">This month</p>
        </div>
        <div
          className={`${bgColor} ${color} w-16 h-16 rounded-full flex items-center justify-center text-3xl`}
        >
          {icon}
        </div>
      </div>
      <div className="mt-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`${bgColor.replace('bg-', 'bg-')} h-2 rounded-full`}
            style={{ width: `${Math.min((value / 20) * 100, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;