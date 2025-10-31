// Real API functions using fetch to communicate with the Express backend
// Base URL for your backend API (can be configured with Vite env VITE_API_URL)
const API_BASE_URL = (import.meta as any)?.env?.VITE_API_URL || 'http://localhost:5000/api'; // Update this with your backend URL

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  token?: string;
}

export interface Question {
  id: string;
  type: 'text' | 'multiple-choice' | 'checkboxes' | 'dropdown' | 'rating' | 'date';
  question: string;
  options?: string[];
  required: boolean;
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdBy: string;
  createdAt: string;
  responseCount: number;
}

export interface Response {
  id: string;
  surveyId: string;
  answers: { [questionId: string]: any };
  submittedAt: string;
}

// Local storage keys
const STORAGE_KEYS = {
  USER: 'survey_app_user',
  SURVEYS: 'survey_app_surveys',
  RESPONSES: 'survey_app_responses',
};

// small helper to get stored user/token
const getStoredUser = (): User | null => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER);
  return userStr ? JSON.parse(userStr) : null;
};

const getAuthHeader = (): HeadersInit => {
  const user = getStoredUser();
  return user && user.token ? ({ Authorization: `Bearer ${user.token}` } as HeadersInit) : ({} as HeadersInit);
};

// Auth API calls
export const authAPI = {
  login: async (email: string, password: string): Promise<User> => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        // ensure local logout on unauthorized
        try { authAPI.logout(); } catch {}
      }
      throw new Error(err.message || 'Login failed');
    }
    const user = await res.json();
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  signup: async (name: string, email: string, password: string): Promise<User> => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      if (res.status === 401) {
        try { authAPI.logout(); } catch {}
      }
      throw new Error(err.message || 'Signup failed');
    }
    const user = await res.json();
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  // Dev-only: hit backend dev-login to obtain a mock user when server has MOCK_AUTH enabled
  // devLogin removed (production-ready)

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getCurrentUser: (): User | null => getStoredUser(),
};

// Survey API calls
export const surveyAPI = {
  getAll: async (): Promise<Survey[]> => {
    const res = await fetch(`${API_BASE_URL}/surveys`, { headers: getAuthHeader() });
      if (!res.ok) {
        if (res.status === 401) { authAPI.logout(); throw new Error('Unauthorized - please login'); }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to fetch surveys');
      }
    return res.json();
  },

  getById: async (id: string): Promise<Survey | null> => {
    const res = await fetch(`${API_BASE_URL}/surveys/${id}`, { headers: getAuthHeader() });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('Failed to fetch survey');
      if (!res.ok) {
        if (res.status === 401) { authAPI.logout(); throw new Error('Unauthorized - please login'); }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to fetch survey');
      }
    return res.json();
  },

  create: async (survey: Omit<Survey, 'id' | 'createdAt' | 'responseCount'>): Promise<Survey> => {
    const res = await fetch(`${API_BASE_URL}/surveys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(getAuthHeader() as Record<string, string>) },
      body: JSON.stringify(survey),
    });
      if (!res.ok) {
        if (res.status === 401) { authAPI.logout(); throw new Error('Unauthorized - please login'); }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed to create survey');
      }
    return res.json();
  },

  update: async (id: string, survey: Partial<Survey>): Promise<Survey> => {
    const res = await fetch(`${API_BASE_URL}/surveys/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...(getAuthHeader() as Record<string, string>) },
      body: JSON.stringify(survey),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to update survey');
    }
    return res.json();
  },

  delete: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE_URL}/surveys/${id}`, {
      method: 'DELETE',
      headers: getAuthHeader(),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to delete survey');
    }
  },
};

// Response API calls
export const responseAPI = {
  submit: async (surveyId: string, answers: { [questionId: string]: any }): Promise<Response> => {
    const res = await fetch(`${API_BASE_URL}/responses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ surveyId, answers }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to submit response');
    }
    return res.json();
  },

  getBySurvey: async (surveyId: string): Promise<Response[]> => {
    const res = await fetch(`${API_BASE_URL}/responses/survey/${surveyId}`);
    if (!res.ok) throw new Error('Failed to fetch responses');
    return res.json();
  },
};
