const Claim = require('../models/Claim');
const Beneficiary = require('../models/Beneficiary');

// @desc    Submit a new medical claim for cardio services
// @route   POST /api/claims/submit
// @access  Private (e.g., for authenticated providers)
exports.submitClaim = async (req, res) => {
  const { beneficiaryId, providerName, serviceDate, serviceDescription, procedureCode, diagnosisCode, billedAmount } = req.body;

  try {
    // Basic validation: Check if beneficiary exists
    const beneficiary = await Beneficiary.findById(beneficiaryId);
    if (!beneficiary) {
      return res.status(404).json({ message: 'Beneficiary not found for the given ID.' });
    }

    const claim = new Claim({
      beneficiary: beneficiaryId,
      providerName,
      serviceDate,
      serviceDescription,
      procedureCode,
      diagnosisCode,
      billedAmount,
      status: 'Submitted', // Initial status
    });

    await claim.save();

    // Here you would typically perform initial validation checks
    // and then queue the claim for adjudication.

    res.status(201).json({
      message: 'Claim submitted successfully. Awaiting initial validation.',
      claimId: claim._id,
      confirmation: `CLAIM-${claim._id.toString().substring(0, 8)}`,
      claim,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get claim by ID
// @route   GET /api/claims/:id
// @access  Private (e.g., for authenticated providers/admins)
exports.getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id).populate('beneficiary', 'firstName lastName medicareId');

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    res.json(claim);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};