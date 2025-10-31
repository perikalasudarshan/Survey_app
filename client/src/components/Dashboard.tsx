import { useState } from 'react';
import { Plus, FileText, Trash2, BarChart, Copy, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Survey } from '../utils/api';
import { toast } from 'sonner@2.0.3';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface DashboardProps {
  surveys: Survey[];
  onCreateSurvey: () => void;
  onEditSurvey: (id: string) => void;
  onDeleteSurvey: (id: string) => void;
  onViewAnalytics: (id: string) => void;
  onViewSurvey: (id: string) => void;
}

export function Dashboard({
  surveys,
  onCreateSurvey,
  onEditSurvey,
  onDeleteSurvey,
  onViewAnalytics,
  onViewSurvey,
}: DashboardProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [surveyToDelete, setSurveyToDelete] = useState<string | null>(null);

  const handleDeleteClick = (surveyId: string) => {
    setSurveyToDelete(surveyId);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (surveyToDelete) {
      onDeleteSurvey(surveyToDelete);
      setDeleteDialogOpen(false);
      setSurveyToDelete(null);
    }
  };

  const copyShareLink = (surveyId: string) => {
    const link = `${window.location.origin}?survey=${surveyId}`;
    navigator.clipboard.writeText(link);
    toast.success('Survey link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">My Surveys</h1>
          <p className="text-gray-600">Create, manage, and analyze your surveys</p>
        </div>

        {/* Create Button */}
        <Button onClick={onCreateSurvey} className="mb-6" size="lg">
          <Plus className="h-5 w-5 mr-2" />
          Create New Survey
        </Button>

        {/* Surveys Grid */}
        {surveys.length === 0 ? (
          <Card className="p-12 text-center">
            <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-gray-600">No surveys yet</h3>
            <p className="text-gray-500 mb-6">
              Create your first survey to start collecting responses
            </p>
            <Button onClick={onCreateSurvey}>
              <Plus className="h-4 w-4 mr-2" />
              Create Survey
            </Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {surveys.map((survey) => (
              <Card key={survey.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl flex-1">{survey.title}</h3>
                    <Badge variant="secondary">{survey.responseCount} responses</Badge>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {survey.description || 'No description'}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <FileText className="h-4 w-4" />
                  <span>{survey.questions.length} questions</span>
                </div>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => onEditSurvey(survey.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => onViewAnalytics(survey.id)}
                    >
                      <BarChart className="h-4 w-4 mr-1" />
                      Analytics
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => copyShareLink(survey.id)}
                    >
                      <Copy className="h-4 w-4 mr-1" />
                      Copy Link
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => onViewSurvey(survey.id)}
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Preview
                    </Button>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="w-full"
                    onClick={() => handleDeleteClick(survey.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>

                <div className="mt-4 pt-4 border-t text-xs text-gray-500">
                  Created {new Date(survey.createdAt).toLocaleDateString()}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the survey and all its responses. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
