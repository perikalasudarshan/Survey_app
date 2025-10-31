const express = require('express');
const router = express.Router();
const { submitResponse, getBySurvey, analytics } = require('../controllers/responseController');

router.post('/', submitResponse); // public: anyone can submit
router.get('/survey/:surveyId', getBySurvey);
router.get('/analytics/:surveyId', analytics);

module.exports = router;
