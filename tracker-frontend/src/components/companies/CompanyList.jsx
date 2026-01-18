// src/components/companies/CompanyList.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import companyService from '../../services/companyService';
import applicationService from '../../services/applicationService';

const CompanyList = () => {
  const { user } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [skillGap, setSkillGap] = useState(null);
  const [applicationForm, setApplicationForm] = useState({
    position: '',
    applicationType: 'Full-time',
    deadlineDate: '',
    notes: '',
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const data = await companyService.getAllCompanies();
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (company) => {
    setSelectedCompany(company);
    try {
      const gap = await applicationService.getSkillGap(user.id, company.id);
      setSkillGap(gap);
    } catch (error) {
      console.error('Error fetching skill gap:', error);
    }
    setShowModal(true);
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    try {
      await applicationService.createApplication(user.id, {
        ...applicationForm,
        companyId: selectedCompany.id,
      });
      alert('Application submitted successfully!');
      setShowModal(false);
      setApplicationForm({ position: '', applicationType: 'Full-time', deadlineDate: '', notes: '' });
    } catch (error) {
      console.error('Error creating application:', error);
      alert('Failed to submit application');
    }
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
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Companies</h1>
        <p className="text-gray-600 mt-2">Browse and apply to available companies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <div key={company.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {company.logoUrl && (
                  <img src={company.logoUrl} alt={company.name} className="w-12 h-12 rounded-lg" />
                )}
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{company.name}</h3>
                  <p className="text-sm text-gray-500">{company.industry}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm mb-4">
              <p className="text-gray-600">📍 {company.location}</p>
              <p className="text-gray-600">💰 Avg Package: ₹{company.averagePackage} LPA</p>
              <p className="text-gray-600">🏢 Type: {company.companyType}</p>
              <p className="text-gray-600">👥 Hiring: {company.hiringCount} positions</p>
            </div>

            <div className="mb-4">
              <p className="text-xs font-semibold text-gray-700 mb-2">Required Skills:</p>
              <div className="flex flex-wrap gap-1">
                {company.requiredSkills?.slice(0, 4).map((skill, idx) => (
                  <span key={idx} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                    {skill}
                  </span>
                ))}
                {company.requiredSkills?.length > 4 && (
                  <span className="text-xs text-gray-500">+{company.requiredSkills.length - 4} more</span>
                )}
              </div>
            </div>

            <button
              onClick={() => handleApply(company)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {/* Application Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">Apply to {selectedCompany?.name}</h2>

            {/* Skill Gap Analysis */}
            {skillGap && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold mb-2">Skill Match Analysis</h3>
                <div className="flex items-center mb-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-green-500 h-4 rounded-full"
                      style={{ width: `${skillGap.matchPercentage}%` }}
                    ></div>
                  </div>
                  <span className="ml-3 font-bold text-lg">{skillGap.matchPercentage}%</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-green-700">✅ Matching Skills:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {skillGap.matchingSkills?.map((skill, idx) => (
                        <span key={idx} className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-red-700">❌ Missing Skills:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {skillGap.missingSkills?.map((skill, idx) => (
                        <span key={idx} className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Position</label>
                <input
                  type="text"
                  value={applicationForm.position}
                  onChange={(e) => setApplicationForm({...applicationForm, position: e.target.value})}
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="e.g., Software Engineer"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Application Type</label>
                <select
                  value={applicationForm.applicationType}
                  onChange={(e) => setApplicationForm({...applicationForm, applicationType: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option>Full-time</option>
                  <option>Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Deadline Date</label>
                <input
                  type="date"
                  value={applicationForm.deadlineDate}
                  onChange={(e) => setApplicationForm({...applicationForm, deadlineDate: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Notes</label>
                <textarea
                  value={applicationForm.notes}
                  onChange={(e) => setApplicationForm({...applicationForm, notes: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  rows="3"
                  placeholder="Preparation notes, referrals, etc."
                ></textarea>
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
                >
                  Submit Application
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyList;