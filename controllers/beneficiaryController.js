const Beneficiary = require('../models/Beneficiary');

// @desc    Register a new Medicare beneficiary
// @route   POST /api/beneficiaries/enroll
// @access  Public
exports.enrollBeneficiary = async (req, res) => {
  const { firstName, lastName, dob, medicareId, contact, planSelection } = req.body;

  try {
    const existingBeneficiary = await Beneficiary.findOne({ medicareId });
    if (existingBeneficiary) {
      return res.status(400).json({ message: 'Beneficiary with this Medicare ID already exists' });
    }

    const beneficiary = new Beneficiary({
      firstName,
      lastName,
      dob,
      medicareId,
      contact,
      planSelection,
      eligibilityStatus: 'Pending', // Initial status, will be validated later
    });

    await beneficiary.save();

    // Here you would typically trigger an eligibility validation service
    // For now, we'll just return the created beneficiary with a confirmation.

    res.status(201).json({
      message: 'Beneficiary enrolled successfully. Eligibility validation pending.',
      beneficiaryId: beneficiary._id,
      confirmationNumber: beneficiary._id.toString().substring(0, 10), // Example confirmation
      beneficiary,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get beneficiary by ID
// @route   GET /api/beneficiaries/:id
// @access  Public (for now, would be protected)
exports.getBeneficiaryById = async (req, res) => {
  try {
    const beneficiary = await Beneficiary.findById(req.params.id);

    if (!beneficiary) {
      return res.status(404).json({ message: 'Beneficiary not found' });
    }

    res.json(beneficiary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};