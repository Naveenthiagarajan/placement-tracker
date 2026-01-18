// src/utils/helpers.js
import { STATUS_COLORS } from './constants';

/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Get status color classes
 */
export const getStatusColor = (status) => {
  return STATUS_COLORS[status] || STATUS_COLORS.APPLIED;
};

/**
 * Calculate days until deadline
 */
export const getDaysUntilDeadline = (deadlineDate) => {
  if (!deadlineDate) return null;
  const today = new Date();
  const deadline = new Date(deadlineDate);
  const diffTime = deadline - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * Check if deadline is approaching (within 3 days)
 */
export const isDeadlineApproaching = (deadlineDate) => {
  const days = getDaysUntilDeadline(deadlineDate);
  return days !== null && days <= 3 && days >= 0;
};

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 */
export const validatePassword = (password) => {
  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters' };
  }
  return { valid: true, message: '' };
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Calculate skill match percentage
 */
export const calculateSkillMatch = (userSkills, requiredSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) return 0;
  
  const matching = userSkills.filter((skill) =>
    requiredSkills.includes(skill)
  ).length;
  
  return Math.round((matching / requiredSkills.length) * 100);
};

/**
 * Get initials from full name
 */
export const getInitials = (fullName) => {
  if (!fullName) return '?';
  return fullName
    .split(' ')
    .map((name) => name.charAt(0))
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Format currency (Indian Rupees)
 */
export const formatCurrency = (amount) => {
  if (!amount) return '₹0';
  return `₹${amount.toFixed(2)} LPA`;
};

/**
 * Group applications by status
 */
export const groupApplicationsByStatus = (applications) => {
  return applications.reduce((acc, app) => {
    const status = app.status;
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(app);
    return acc;
  }, {});
};

/**
 * Sort applications by date
 */
export const sortApplicationsByDate = (applications, ascending = false) => {
  return [...applications].sort((a, b) => {
    const dateA = new Date(a.appliedDate);
    const dateB = new Date(b.appliedDate);
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

/**
 * Filter applications by search query
 */
export const filterApplications = (applications, searchQuery) => {
  if (!searchQuery) return applications;
  
  const query = searchQuery.toLowerCase();
  return applications.filter(
    (app) =>
      app.companyName.toLowerCase().includes(query) ||
      app.position.toLowerCase().includes(query) ||
      app.status.toLowerCase().includes(query)
  );
};

/**
 * Debounce function for search
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

/**
 * Get error message from API response
 */
export const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};

/**
 * Generate random color for avatar
 */
export const getRandomColor = () => {
  const colors = [
    'bg-blue-600',
    'bg-green-600',
    'bg-yellow-600',
    'bg-red-600',
    'bg-purple-600',
    'bg-pink-600',
    'bg-indigo-600',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};