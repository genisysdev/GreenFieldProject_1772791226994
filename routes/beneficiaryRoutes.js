const express = require('express');
const { enrollBeneficiary, getBeneficiaryById } = require('../controllers/beneficiaryController');
const router = express.Router();

// Route for beneficiary enrollment
router.post('/enroll', enrollBeneficiary);

// Route to get a specific beneficiary
router.get('/:id', getBeneficiaryById);

module.exports = router;