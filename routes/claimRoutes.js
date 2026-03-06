const express = require('express');
const { submitClaim, getClaimById } = require('../controllers/claimController');
const router = express.Router();

// Route for submitting a new claim
router.post('/submit', submitClaim);

// Route to get a specific claim
router.get('/:id', getClaimById);

module.exports = router;