// src/components/companies/SkillGapAnalysis.jsx
import React from 'react';

const SkillGapAnalysis = ({ skillGap }) => {
  if (!skillGap) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-gray-500 text-center">Loading skill analysis...</p>
      </div>
    );
  }

  const getPercentageColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
      <h3 className="font-bold text-lg mb-4 text-gray-900">
        🎯 Skill Match Analysis
      </h3>

      {/* Match Percentage */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Overall Match
          </span>
          <span
            className={`text-2xl font-bold ${getPercentageColor(
              skillGap.matchPercentage
            )}`}
          >
            {skillGap.matchPercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className={`${getProgressColor(
              skillGap.matchPercentage
            )} h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2`}
            style={{ width: `${skillGap.matchPercentage}%` }}
          >
            <span className="text-xs text-white font-semibold">
              {skillGap.matchPercentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Skills Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Matching Skills */}
        <div>
          <div className="flex items-center mb-2">
            <span className="text-green-600 mr-2">✅</span>
            <h4 className="font-semibold text-gray-900">
              You Have ({skillGap.matchingSkills?.length || 0})
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {skillGap.matchingSkills && skillGap.matchingSkills.length > 0 ? (
              skillGap.matchingSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium border border-green-300"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-gray-500">No matching skills</p>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div>
          <div className="flex items-center mb-2">
            <span className="text-red-600 mr-2">❌</span>
            <h4 className="font-semibold text-gray-900">
              Need to Learn ({skillGap.missingSkills?.length || 0})
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {skillGap.missingSkills && skillGap.missingSkills.length > 0 ? (
              skillGap.missingSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium border border-red-300"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-green-600 font-semibold">
                🎉 You have all required skills!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="mt-4 p-3 bg-white rounded-lg border border-blue-200">
        <p className="text-sm text-gray-700">
          {skillGap.matchPercentage >= 80 ? (
            <>
              🎉 <strong>Excellent match!</strong> You're well-qualified for
              this position.
            </>
          ) : skillGap.matchPercentage >= 60 ? (
            <>
              👍 <strong>Good match!</strong> Consider learning the missing
              skills to strengthen your application.
            </>
          ) : skillGap.matchPercentage >= 40 ? (
            <>
              ⚠️ <strong>Moderate match.</strong> Focus on learning key missing
              skills before applying.
            </>
          ) : (
            <>
              📚 <strong>Low match.</strong> Consider gaining more relevant
              skills before applying to this role.
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;