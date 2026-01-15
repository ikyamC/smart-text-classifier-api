const classifyService = require('../services/classify.service');

exports.classifyText = (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({
      message: 'text is required'
    });
  }

  const result = classifyService.classify(text);
  res.json(result);
};
