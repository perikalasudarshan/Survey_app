const Survey = require('../models/Survey');

exports.createSurvey = async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    console.log('[createSurvey] user:', req.user && req.user.id, 'body:', JSON.stringify(req.body));
    const survey = new Survey({ title, description, questions, createdBy: req.user.id });
    await survey.save();
    res.json(survey);
  } catch (err) {
    console.error('[createSurvey] error', err && err.message);
    res.status(500).json({ message: err && err.message ? err.message : 'Server error' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const surveys = await Survey.find().populate('createdBy', 'name email');
    res.json(surveys);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id).populate('createdBy', 'name email');
    if (!survey) return res.status(404).json({ message: 'Survey not found' });
    res.json(survey);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateSurvey = async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);
    if (!survey) return res.status(404).json({ message: 'Survey not found' });
    if (survey.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    Object.assign(survey, req.body);
    await survey.save();
    res.json(survey);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteSurvey = async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);
    if (!survey) return res.status(404).json({ message: 'Survey not found' });
    if (survey.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await survey.remove();
    res.json({ message: 'Survey deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
