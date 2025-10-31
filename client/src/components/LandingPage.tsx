import { BarChart3, FileText, Share2, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <BarChart3 className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-5xl mb-6 text-gray-900">
            Create Beautiful Surveys in Minutes
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Design professional surveys, collect responses, and analyze data with powerful analytics. 
            All in one simple, intuitive platform.
          </p>
          <Button size="lg" onClick={onGetStarted} className="bg-blue-600 hover:bg-blue-700">
            Get Started Free
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl text-center mb-12 text-gray-900">
          Everything You Need to Build Better Surveys
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl mb-2">Easy Survey Builder</h3>
            <p className="text-gray-600">
              Drag and drop interface with multiple question types. Create surveys that look professional
              without any design skills.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <Share2 className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl mb-2">Share Anywhere</h3>
            <p className="text-gray-600">
              Generate shareable links instantly. Collect responses from anyone, anywhere. 
              No login required for respondents.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl mb-2">Powerful Analytics</h3>
            <p className="text-gray-600">
              Visualize your data with beautiful charts and graphs. Export responses and 
              gain insights in real-time.
            </p>
          </Card>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl mb-2">100K+</p>
              <p className="text-blue-100">Surveys Created</p>
            </div>
            <div>
              <p className="text-4xl mb-2">5M+</p>
              <p className="text-blue-100">Responses Collected</p>
            </div>
            <div>
              <p className="text-4xl mb-2">50K+</p>
              <p className="text-blue-100">Happy Users</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl mb-4 text-gray-900">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Join thousands of users creating amazing surveys today.
        </p>
        <Button size="lg" onClick={onGetStarted} className="bg-blue-600 hover:bg-blue-700">
          Create Your First Survey
        </Button>
      </div>
    </div>
  );
}
