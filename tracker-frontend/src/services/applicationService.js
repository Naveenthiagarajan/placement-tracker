// src/services/applicationService.js
import api from './api';

const applicationService = {
  createApplication: async (userId, data) => {
    const response = await api.post(`/applications/create/${userId}`, data);
    return response.data;
  },

  getUserApplications: async (userId) => {
    const response = await api.get(`/applications/user/${userId}`);
    return response.data;
  },

  updateApplicationStatus: async (applicationId, status) => {
    const response = await api.put(`/applications/${applicationId}/status`, null, {
      params: { status }
    });
    return response.data;
  },

  getDashboardStats: async (userId) => {
    const response = await api.get(`/applications/stats/${userId}`);
    return response.data;
  },

  getSkillGap: async (userId, companyId) => {
    const response = await api.get(`/applications/skill-gap/${userId}/${companyId}`);
    return response.data;
  },
};

export default applicationService;