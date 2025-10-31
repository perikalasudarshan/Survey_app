import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { AuthForm } from './components/AuthForm';
import { Dashboard } from './components/Dashboard';
import { SurveyBuilder } from './components/SurveyBuilder';
import { SurveyPreview } from './components/SurveyPreview';
import { SurveyAnalytics } from './components/SurveyAnalytics';
import { authAPI, surveyAPI, responseAPI, User, Survey, Response } from './utils/api';

type View = 
  | { type: 'landing' }
  | { type: 'auth' }
  | { type: 'dashboard' }
  | { type: 'create-survey' }
  | { type: 'edit-survey'; surveyId: string }
  | { type: 'view-survey'; surveyId: string }
  | { type: 'analytics'; surveyId: string }
  | { type: 'public-survey'; surveyId: string };

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>({ type: 'landing' });
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(false);

  // Check for logged in user and public survey link on mount
  useEffect(() => {
    const currentUser = authAPI.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setView({ type: 'dashboard' });
      loadSurveys();
    }

    // Check for public survey in URL
    const urlParams = new URLSearchParams(window.location.search);
    const surveyId = urlParams.get('survey');
    if (surveyId) {
      setView({ type: 'public-survey', surveyId });
    }
  }, []);

  const loadSurveys = async () => {
    try {
      const data = await surveyAPI.getAll();
      setSurveys(data);
    } catch (error) {
      console.error('Failed to load surveys:', error);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    try {
      const user = await authAPI.login(email, password);
      setUser(user);
      setView({ type: 'dashboard' });
      await loadSurveys();
      toast.success('Welcome back!');
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    setLoading(true);
    try {
      const user = await authAPI.signup(name, email, password);
      setUser(user);
      setView({ type: 'dashboard' });
      toast.success('Account created successfully!');
    } catch (error) {
      toast.error('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    setUser(null);
    setSurveys([]);
    setView({ type: 'landing' });
    toast.success('Logged out successfully');
  };

  const handleCreateSurvey = async (title: string, description: string, questions: any[]) => {
    if (!user) return;
    
    setLoading(true);
    try {
      await surveyAPI.create({
        title,
        description,
        questions,
        createdBy: user.id,
      });
      await loadSurveys();
      setView({ type: 'dashboard' });
      toast.success('Survey created successfully!');
    } catch (error) {
      // Show server error message if available
      const msg = (error as any)?.message || 'Failed to create survey';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSurvey = async (
    surveyId: string,
    title: string,
    description: string,
    questions: any[]
  ) => {
    setLoading(true);
    try {
      await surveyAPI.update(surveyId, { title, description, questions });
      await loadSurveys();
      setView({ type: 'dashboard' });
      toast.success('Survey updated successfully!');
    } catch (error) {
      toast.error('Failed to update survey');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSurvey = async (surveyId: string) => {
    try {
      await surveyAPI.delete(surveyId);
      await loadSurveys();
      toast.success('Survey deleted');
    } catch (error) {
      toast.error('Failed to delete survey');
    }
  };

  const handleSubmitResponse = async (surveyId: string, answers: any) => {
    setLoading(true);
    try {
      await responseAPI.submit(surveyId, answers);
      toast.success('Response submitted successfully!');
    } catch (error) {
      toast.error('Failed to submit response');
    } finally {
      setLoading(false);
    }
  };

  // Render based on current view
  const renderView = () => {
    switch (view.type) {
      case 'landing':
        return <LandingPage onGetStarted={() => setView({ type: 'auth' })} />;

      case 'auth':
        return (
          <AuthForm
            onLogin={handleLogin}
            onSignup={handleSignup}
            loading={loading}
          />
        );

      case 'dashboard':
        return (
          <Dashboard
            surveys={surveys}
            onCreateSurvey={() => setView({ type: 'create-survey' })}
            onEditSurvey={(id) => setView({ type: 'edit-survey', surveyId: id })}
            onDeleteSurvey={handleDeleteSurvey}
            onViewAnalytics={(id) => setView({ type: 'analytics', surveyId: id })}
            onViewSurvey={(id) => setView({ type: 'view-survey', surveyId: id })}
          />
        );

      case 'create-survey':
        return (
          <SurveyBuilder
            onSave={handleCreateSurvey}
            onBack={() => setView({ type: 'dashboard' })}
            loading={loading}
          />
        );

      case 'edit-survey': {
        const survey = surveys.find((s) => s.id === view.surveyId);
        if (!survey) {
          setView({ type: 'dashboard' });
          return null;
        }
        return (
          <SurveyBuilder
            initialTitle={survey.title}
            initialDescription={survey.description}
            initialQuestions={survey.questions}
            onSave={(title, description, questions) =>
              handleUpdateSurvey(view.surveyId, title, description, questions)
            }
            onBack={() => setView({ type: 'dashboard' })}
            loading={loading}
          />
        );
      }

      case 'view-survey': {
        const survey = surveys.find((s) => s.id === view.surveyId);
        if (!survey) {
          setView({ type: 'dashboard' });
          return null;
        }
        return (
          <SurveyPreview
            survey={survey}
            onSubmit={(answers) => handleSubmitResponse(view.surveyId, answers)}
            onBack={() => setView({ type: 'dashboard' })}
            loading={loading}
          />
        );
      }

      case 'analytics': {
        const survey = surveys.find((s) => s.id === view.surveyId);
        if (!survey) {
          setView({ type: 'dashboard' });
          return null;
        }
        return <AnalyticsView survey={survey} onBack={() => setView({ type: 'dashboard' })} />;
      }

      case 'public-survey':
        return <PublicSurveyView surveyId={view.surveyId} />;

      default:
        return <LandingPage onGetStarted={() => setView({ type: 'auth' })} />;
    }
  };

  return (
    <div>
      {user && view.type !== 'public-survey' && (
        <Navbar user={user} onLogout={handleLogout} />
      )}
      {renderView()}
      <Toaster position="top-right" />
    </div>
  );
}

// Analytics View Component
function AnalyticsView({ survey, onBack }: { survey: Survey; onBack: () => void }) {
  const [responses, setResponses] = useState<Response[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResponses();
  }, [survey.id]);

  const loadResponses = async () => {
    try {
      const data = await responseAPI.getBySurvey(survey.id);
      setResponses(data);
    } catch (error) {
      console.error('Failed to load responses:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading analytics...</p>
      </div>
    );
  }

  return <SurveyAnalytics survey={survey} responses={responses} onBack={onBack} />;
}

// Public Survey View Component
function PublicSurveyView({ surveyId }: { surveyId: string }) {
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadSurvey();
  }, [surveyId]);

  const loadSurvey = async () => {
    try {
      const data = await surveyAPI.getById(surveyId);
      setSurvey(data);
    } catch (error) {
      console.error('Failed to load survey:', error);
      toast.error('Survey not found');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (answers: any) => {
    setSubmitting(true);
    try {
      await responseAPI.submit(surveyId, answers);
    } catch (error) {
      toast.error('Failed to submit response');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <p className="text-gray-600">Loading survey...</p>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl mb-2">Survey Not Found</h2>
          <p className="text-gray-600">This survey may have been deleted or the link is invalid.</p>
        </div>
      </div>
    );
  }

  return (
    <SurveyPreview
      survey={survey}
      onSubmit={handleSubmit}
      loading={submitting}
      isPublic={true}
    />
  );
}
