import { useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Survey } from '../utils/api';

interface SurveyPreviewProps {
  survey: Survey;
  onSubmit: (answers: { [questionId: string]: any }) => void;
  onBack?: () => void;
  loading: boolean;
  isPublic?: boolean;
}

export function SurveyPreview({
  survey,
  onSubmit,
  onBack,
  loading,
  isPublic = false,
}: SurveyPreviewProps) {
  const [answers, setAnswers] = useState<{ [questionId: string]: any }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required questions
    const missingRequired = survey.questions.filter(
      (q) => q.required && !answers[q.id]
    );

    if (missingRequired.length > 0) {
      alert('Please answer all required questions');
      return;
    }

    onSubmit(answers);
    setSubmitted(true);
  };

  const handleCheckboxChange = (questionId: string, option: string, checked: boolean) => {
    const current = answers[questionId] || [];
    if (checked) {
      setAnswers({ ...answers, [questionId]: [...current, option] });
    } else {
      setAnswers({ ...answers, [questionId]: current.filter((o: string) => o !== option) });
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl mb-2">Thank you!</h2>
            <p className="text-gray-600">Your response has been recorded.</p>
          </div>
          {onBack && (
            <Button onClick={onBack} className="mt-4">
              Back to Dashboard
            </Button>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        {!isPublic && onBack && (
          <Button variant="outline" onClick={onBack} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        )}

        {/* Survey Header */}
        <Card className="p-8 mb-6">
          <h1 className="text-3xl mb-3">{survey.title}</h1>
          {survey.description && <p className="text-gray-600">{survey.description}</p>}
        </Card>

        {/* Survey Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {survey.questions.map((question, index) => (
              <Card key={question.id} className="p-6">
                <Label className="text-lg mb-4 block">
                  {index + 1}. {question.question}
                  {question.required && <span className="text-red-500 ml-1">*</span>}
                </Label>

                {/* Text Input */}
                {question.type === 'text' && (
                  <Textarea
                    placeholder="Your answer"
                    value={answers[question.id] || ''}
                    onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                    required={question.required}
                  />
                )}

                {/* Multiple Choice */}
                {question.type === 'multiple-choice' && question.options && (
                  <RadioGroup
                    value={answers[question.id]}
                    onValueChange={(value) => setAnswers({ ...answers, [question.id]: value })}
                    required={question.required}
                  >
                    {question.options.map((option, optionIndex) => (
                      <div key={optionIndex} className="flex items-center space-x-2">
                        <RadioGroupItem
                          value={option}
                          id={`${question.id}-${optionIndex}`}
                        />
                        <Label
                          htmlFor={`${question.id}-${optionIndex}`}
                          className="cursor-pointer"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {/* Checkboxes */}
                {question.type === 'checkboxes' && question.options && (
                  <div className="space-y-3">
                    {question.options.map((option, optionIndex) => (
                      <div key={optionIndex} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${question.id}-${optionIndex}`}
                          checked={(answers[question.id] || []).includes(option)}
                          onCheckedChange={(checked) =>
                            handleCheckboxChange(question.id, option, checked as boolean)
                          }
                        />
                        <Label
                          htmlFor={`${question.id}-${optionIndex}`}
                          className="cursor-pointer"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </div>
                )}

                {/* Dropdown */}
                {question.type === 'dropdown' && question.options && (
                  <Select
                    value={answers[question.id]}
                    onValueChange={(value) => setAnswers({ ...answers, [question.id]: value })}
                    required={question.required}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {question.options.map((option, optionIndex) => (
                        <SelectItem key={optionIndex} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {/* Rating */}
                {question.type === 'rating' && (
                  <RadioGroup
                    value={answers[question.id]}
                    onValueChange={(value) => setAnswers({ ...answers, [question.id]: value })}
                    className="flex gap-2"
                    required={question.required}
                  >
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <div key={rating} className="flex flex-col items-center">
                        <RadioGroupItem
                          value={rating.toString()}
                          id={`${question.id}-${rating}`}
                          className="mb-1"
                        />
                        <Label
                          htmlFor={`${question.id}-${rating}`}
                          className="cursor-pointer text-sm"
                        >
                          {rating}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}

                {/* Date */}
                {question.type === 'date' && (
                  <Input
                    type="date"
                    value={answers[question.id] || ''}
                    onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                    required={question.required}
                  />
                )}
              </Card>
            ))}
          </div>

          {/* Submit Button */}
          <Card className="p-6 mt-6">
            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              <Send className="h-5 w-5 mr-2" />
              {loading ? 'Submitting...' : 'Submit Response'}
            </Button>
          </Card>
        </form>
      </div>
    </div>
  );
}
