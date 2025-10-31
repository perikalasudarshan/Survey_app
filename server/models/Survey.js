const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  // allow either client-generated string ids (e.g. 'q-1') or ObjectIds
  _id: { type: mongoose.Schema.Types.Mixed },
  id: { type: String },
  question: { type: String, required: true },
  type: { type: String, required: true },
  options: [{ type: String }],
  required: { type: Boolean, default: false },
});

const SurveySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  questions: [QuestionSchema],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  responseCount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Survey', SurveySchema);
