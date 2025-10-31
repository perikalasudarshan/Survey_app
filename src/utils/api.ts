// Mock API functions - Replace these with actual Express/Node.js API calls
// Base URL for your backend API
const API_BASE_URL = 'http://localhost:5000/api'; // Update this with your backend URL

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

// Auth API calls
export const authAPI = {
  login: async (email: string, password: string): Promise<User> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/auth/login`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password }),
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    const user: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      token: 'mock-jwt-token-' + Date.now(),
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  signup: async (name: string, email: string, password: string): Promise<User> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ name, email, password }),
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    const user: User = {
      id: '1',
      email,
      name,
      token: 'mock-jwt-token-' + Date.now(),
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);
    return userStr ? JSON.parse(userStr) : null;
  },
};

// Survey API calls
export const surveyAPI = {
  getAll: async (): Promise<Survey[]> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/surveys`, {
    //   headers: { 'Authorization': `Bearer ${token}` },
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 300));
    const surveysStr = localStorage.getItem(STORAGE_KEYS.SURVEYS);
    return surveysStr ? JSON.parse(surveysStr) : [];
  },

  getById: async (id: string): Promise<Survey | null> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/surveys/${id}`);
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 300));
    const surveysStr = localStorage.getItem(STORAGE_KEYS.SURVEYS);
    const surveys: Survey[] = surveysStr ? JSON.parse(surveysStr) : [];
    return surveys.find(s => s.id === id) || null;
  },

  create: async (survey: Omit<Survey, 'id' | 'createdAt' | 'responseCount'>): Promise<Survey> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/surveys`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`,
    //   },
    //   body: JSON.stringify(survey),
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    const surveysStr = localStorage.getItem(STORAGE_KEYS.SURVEYS);
    const surveys: Survey[] = surveysStr ? JSON.parse(surveysStr) : [];
    
    const newSurvey: Survey = {
      ...survey,
      id: 'survey-' + Date.now(),
      createdAt: new Date().toISOString(),
      responseCount: 0,
    };
    
    surveys.push(newSurvey);
    localStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(surveys));
    return newSurvey;
  },

  update: async (id: string, survey: Partial<Survey>): Promise<Survey> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/surveys/${id}`, {
    //   method: 'PUT',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${token}`,
    //   },
    //   body: JSON.stringify(survey),
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    const surveysStr = localStorage.getItem(STORAGE_KEYS.SURVEYS);
    const surveys: Survey[] = surveysStr ? JSON.parse(surveysStr) : [];
    
    const index = surveys.findIndex(s => s.id === id);
    if (index !== -1) {
      surveys[index] = { ...surveys[index], ...survey };
      localStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(surveys));
      return surveys[index];
    }
    throw new Error('Survey not found');
  },

  delete: async (id: string): Promise<void> => {
    // TODO: Replace with actual API call
    // await fetch(`${API_BASE_URL}/surveys/${id}`, {
    //   method: 'DELETE',
    //   headers: { 'Authorization': `Bearer ${token}` },
    // });
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 300));
    const surveysStr = localStorage.getItem(STORAGE_KEYS.SURVEYS);
    const surveys: Survey[] = surveysStr ? JSON.parse(surveysStr) : [];
    const filtered = surveys.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(filtered));
  },
};

// Response API calls
export const responseAPI = {
  submit: async (surveyId: string, answers: { [questionId: string]: any }): Promise<Response> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/responses`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ surveyId, answers }),
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
    const responsesStr = localStorage.getItem(STORAGE_KEYS.RESPONSES);
    const responses: Response[] = responsesStr ? JSON.parse(responsesStr) : [];
    
    const newResponse: Response = {
      id: 'response-' + Date.now(),
      surveyId,
      answers,
      submittedAt: new Date().toISOString(),
    };
    
    responses.push(newResponse);
    localStorage.setItem(STORAGE_KEYS.RESPONSES, JSON.stringify(responses));
    
    // Update response count
    const surveysStr = localStorage.getItem(STORAGE_KEYS.SURVEYS);
    const surveys: Survey[] = surveysStr ? JSON.parse(surveysStr) : [];
    const survey = surveys.find(s => s.id === surveyId);
    if (survey) {
      survey.responseCount += 1;
      localStorage.setItem(STORAGE_KEYS.SURVEYS, JSON.stringify(surveys));
    }
    
    return newResponse;
  },

  getBySurvey: async (surveyId: string): Promise<Response[]> => {
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/surveys/${surveyId}/responses`, {
    //   headers: { 'Authorization': `Bearer ${token}` },
    // });
    // return response.json();
    
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 300));
    const responsesStr = localStorage.getItem(STORAGE_KEYS.RESPONSES);
    const responses: Response[] = responsesStr ? JSON.parse(responsesStr) : [];
    return responses.filter(r => r.surveyId === surveyId);
  },
};
