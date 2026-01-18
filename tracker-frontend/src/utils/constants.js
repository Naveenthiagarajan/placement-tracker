// src/utils/constants.js

export const APPLICATION_STATUS = {
  APPLIED: 'APPLIED',
  SHORTLISTED: 'SHORTLISTED',
  OA_PENDING: 'OA_PENDING',
  OA_COMPLETED: 'OA_COMPLETED',
  INTERVIEW_SCHEDULED: 'INTERVIEW_SCHEDULED',
  INTERVIEW_CLEARED: 'INTERVIEW_CLEARED',
  SELECTED: 'SELECTED',
  REJECTED: 'REJECTED',
};

export const APPLICATION_STATUS_LABELS = {
  APPLIED: 'Applied',
  SHORTLISTED: 'Shortlisted',
  OA_PENDING: 'OA Pending',
  OA_COMPLETED: 'OA Completed',
  INTERVIEW_SCHEDULED: 'Interview Scheduled',
  INTERVIEW_CLEARED: 'Interview Cleared',
  SELECTED: 'Selected',
  REJECTED: 'Rejected',
};

export const STATUS_COLORS = {
  APPLIED: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    border: 'border-yellow-300',
  },
  SHORTLISTED: {
    bg: 'bg-purple-100',
    text: 'text-purple-800',
    border: 'border-purple-300',
  },
  OA_PENDING: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-300',
  },
  OA_COMPLETED: {
    bg: 'bg-indigo-100',
    text: 'text-indigo-800',
    border: 'border-indigo-300',
  },
  INTERVIEW_SCHEDULED: {
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    border: 'border-orange-300',
  },
  INTERVIEW_CLEARED: {
    bg: 'bg-cyan-100',
    text: 'text-cyan-800',
    border: 'border-cyan-300',
  },
  SELECTED: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-300',
  },
  REJECTED: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-300',
  },
};

export const APPLICATION_TYPES = {
  FULL_TIME: 'Full-time',
  INTERNSHIP: 'Internship',
};

export const COMPANY_TYPES = {
  PRODUCT: 'Product',
  SERVICE: 'Service',
  STARTUP: 'Startup',
};

export const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'E-commerce',
  'Consulting',
  'Manufacturing',
  'Retail',
  'Education',
  'Entertainment',
  'Other',
];

export const SKILL_CATEGORIES = {
  PROGRAMMING: 'Programming Languages',
  FRAMEWORKS: 'Frameworks & Libraries',
  DATABASES: 'Databases',
  TOOLS: 'Tools & Technologies',
  SOFT_SKILLS: 'Soft Skills',
};

export const POPULAR_SKILLS = [
  'Java',
  'Python',
  'JavaScript',
  'React',
  'Node.js',
  'Spring Boot',
  'MySQL',
  'MongoDB',
  'AWS',
  'Docker',
  'Git',
  'Data Structures',
  'Algorithms',
  'System Design',
  'OOP',
];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  APPLICATIONS: {
    LIST: '/applications/user',
    CREATE: '/applications/create',
    UPDATE_STATUS: '/applications',
    STATS: '/applications/stats',
    SKILL_GAP: '/applications/skill-gap',
  },
  COMPANIES: {
    LIST: '/companies',
    DETAIL: '/companies',
    SEARCH: '/companies/search',
  },
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  APPLICATIONS: '/applications',
  COMPANIES: '/companies',
  PROFILE: '/profile',
};

export const LOCAL_STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 20, 50],
};