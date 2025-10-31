import { useMemo } from 'react';
import { ArrowLeft, Download, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Survey, Response } from '../utils/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';

interface SurveyAnalyticsProps {
  survey: Survey;
  responses: Response[];
  onBack: () => void;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#ec4899', '#14b8a6'];

export function SurveyAnalytics({ survey, responses, onBack }: SurveyAnalyticsProps) {
  const analytics = useMemo(() => {
    return survey.questions.map((question) => {
      const questionResponses = responses.map((r) => r.answers[question.id]).filter(Boolean);

      if (question.type === 'multiple-choice' || question.type === 'dropdown') {
        // Count occurrences of each option
        const counts: { [key: string]: number } = {};
        questionResponses.forEach((answer) => {
          counts[answer] = (counts[answer] || 0) + 1;
        });

        const chartData = Object.entries(counts).map(([option, count]) => ({
          name: option,
          value: count,
        }));

        return {
          question,
          type: 'choice',
          data: chartData,
          total: questionResponses.length,
        };
      } else if (question.type === 'checkboxes') {
        // Count each option selected
        const counts: { [key: string]: number } = {};
        questionResponses.forEach((answer: string[]) => {
          answer.forEach((option) => {
            counts[option] = (counts[option] || 0) + 1;
          });
        });

        const chartData = Object.entries(counts).map(([option, count]) => ({
          name: option,
          value: count,
        }));

        return {
          question,
          type: 'checkboxes',
          data: chartData,
          total: questionResponses.length,
        };
      } else if (question.type === 'rating') {
        // Calculate rating distribution
        const counts: { [key: string]: number } = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
        let sum = 0;
        questionResponses.forEach((answer) => {
          counts[answer] = (counts[answer] || 0) + 1;
          sum += parseInt(answer);
        });

        const chartData = Object.entries(counts).map(([rating, count]) => ({
          name: `${rating} Star${rating !== '1' ? 's' : ''}`,
          value: count,
        }));

        const average = questionResponses.length > 0 ? (sum / questionResponses.length).toFixed(2) : '0';

        return {
          question,
          type: 'rating',
          data: chartData,
          total: questionResponses.length,
          average,
        };
      } else {
        // Text responses
        return {
          question,
          type: 'text',
          data: questionResponses,
          total: questionResponses.length,
        };
      }
    });
  }, [survey, responses]);

  const exportCSV = () => {
    // Prepare CSV data
    const headers = ['Timestamp', ...survey.questions.map((q) => q.question)];
    const rows = responses.map((response) => [
      new Date(response.submittedAt).toLocaleString(),
      ...survey.questions.map((q) => {
        const answer = response.answers[q.id];
        if (Array.isArray(answer)) {
          return answer.join('; ');
        }
        return answer || '';
      }),
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    // Download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${survey.title.replace(/[^a-z0-9]/gi, '_')}_responses.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button variant="outline" onClick={exportCSV} disabled={responses.length === 0}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Survey Info */}
        <Card className="p-6 mb-6">
          <h1 className="text-3xl mb-2">{survey.title}</h1>
          <p className="text-gray-600 mb-4">{survey.description}</p>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span className="text-lg">{responses.length} Total Responses</span>
          </div>
        </Card>

        {/* Analytics */}
        {responses.length === 0 ? (
          <Card className="p-12 text-center">
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-gray-600">No responses yet</h3>
            <p className="text-gray-500">
              Share your survey link to start collecting responses
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            {analytics.map((item, index) => (
              <Card key={item.question.id} className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl mb-1">
                    {index + 1}. {item.question.question}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{item.total} responses</Badge>
                    {item.average && (
                      <Badge variant="outline">Average: {item.average} / 5</Badge>
                    )}
                  </div>
                </div>

                {/* Chart for choice-based questions */}
                {(item.type === 'choice' || item.type === 'checkboxes' || item.type === 'rating') && (
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={item.data}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#3b82f6" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={item.data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {item.data.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {/* Text responses table */}
                {item.type === 'text' && (
                  <div className="max-h-96 overflow-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Response</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {responses.map((response) => {
                          const answer = response.answers[item.question.id];
                          if (!answer) return null;
                          return (
                            <TableRow key={response.id}>
                              <TableCell>{answer}</TableCell>
                              <TableCell className="text-gray-500">
                                {new Date(response.submittedAt).toLocaleDateString()}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* All Responses Table */}
        {responses.length > 0 && (
          <Card className="p-6 mt-6">
            <h2 className="text-2xl mb-4">All Responses</h2>
            <div className="overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    {survey.questions.map((q) => (
                      <TableHead key={q.id}>{q.question}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {responses.map((response) => (
                    <TableRow key={response.id}>
                      <TableCell className="text-gray-500">
                        {new Date(response.submittedAt).toLocaleDateString()}
                      </TableCell>
                      {survey.questions.map((q) => {
                        const answer = response.answers[q.id];
                        return (
                          <TableCell key={q.id}>
                            {Array.isArray(answer) ? answer.join(', ') : answer || '-'}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
