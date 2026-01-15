const express = require('express');
const router = express.Router();

const classifyController = require('../controllers/classify.controller');

router.post('/', classifyController.classifyText);

module.exports = router;
