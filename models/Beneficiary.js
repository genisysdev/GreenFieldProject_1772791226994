const mongoose = require('mongoose');

const beneficiarySchema = mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dob: { type: Date, required: true },
  medicareId: { type: String, required: true, unique: true },
  contact: {
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    address: { type: String },
  },
  planSelection: { type: String, required: true }, // e.g., 'Cardio-Plus', 'Standard-Cardio'
  enrollmentDate: { type: Date, default: Date.now },
  eligibilityStatus: { type: String, default: 'Pending' }, // 'Pending', 'Eligible', 'Ineligible'
}, {
  timestamps: true,
});

const Beneficiary = mongoose.model('Beneficiary', beneficiarySchema);

module.exports = Beneficiary;