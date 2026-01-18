// src/components/companies/CompanyCard.jsx
import React from 'react';

const CompanyCard = ({ company, onApply }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {company.logoUrl && (
            <img
              src={company.logoUrl}
              alt={company.name}
              className="w-14 h-14 rounded-lg object-cover"
            />
          )}
          <div>
            <h3 className="font-bold text-lg text-gray-900">{company.name}</h3>
            <p className="text-sm text-gray-500">{company.industry}</p>
          </div>
        </div>
        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
          {company.companyType}
        </span>
      </div>

      <div className="space-y-2 text-sm mb-4">
        <div className="flex items-center text-gray-600">
          <span className="mr-2">📍</span>
          <span>{company.location}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <span className="mr-2">💰</span>
          <span>Avg Package: ₹{company.averagePackage} LPA</span>
        </div>
        <div className="flex items-center text-gray-600">
          <span className="mr-2">👥</span>
          <span>Hiring: {company.hiringCount} positions</span>
        </div>
      </div>

      {company.description && (
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {company.description}
        </p>
      )}

      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-700 mb-2">
          Required Skills:
        </p>
        <div className="flex flex-wrap gap-1">
          {company.requiredSkills?.slice(0, 4).map((skill, idx) => (
            <span
              key={idx}
              className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded font-medium"
            >
              {skill}
            </span>
          ))}
          {company.requiredSkills?.length > 4 && (
            <span className="text-xs text-gray-500 px-2 py-1">
              +{company.requiredSkills.length - 4} more
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => onApply(company)}
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center space-x-2"
      >
        <span>Apply Now</span>
        <span>→</span>
      </button>
    </div>
  );
};

export default CompanyCard;