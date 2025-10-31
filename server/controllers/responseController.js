const Response = require('../models/Response');
const Survey = require('../models/Survey');

exports.submitResponse = async (req, res) => {
  try {
    const { surveyId, answers } = req.body;
    const survey = await Survey.findById(surveyId);
    if (!survey) return res.status(404).json({ message: 'Survey not found' });

    const response = new Response({ survey: surveyId, answers });
    await response.save();

    survey.responseCount = (survey.responseCount || 0) + 1;
    await survey.save();

    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getBySurvey = async (req, res) => {
  try {
    const responses = await Response.find({ survey: req.params.surveyId });
    res.json(responses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.analytics = async (req, res) => {
  try {
    const surveyId = req.params.surveyId;
    const responses = await Response.find({ survey: surveyId });

    // Very basic aggregation: count responses and collect answers
    const aggregate = { totalResponses: responses.length, answers: responses.map(r => r.answers) };
    res.json(aggregate);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
