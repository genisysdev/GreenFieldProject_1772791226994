const mongoose = require('mongoose');

const claimSchema = mongoose.Schema({
  beneficiary: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Beneficiary',
    required: true,
  },
  providerName: { type: String, required: true },
  serviceDate: { type: Date, required: true },
  serviceDescription: { type: String, required: true },
  procedureCode: { type: String, required: true },
  diagnosisCode: { type: String, required: true },
  billedAmount: { type: Number, required: true },
  status: { type: String, default: 'Submitted' }, // 'Submitted', 'Pending Adjudication', 'Approved', 'Denied'
  submissionDate: { type: Date, default: Date.now },
  adjudicationDate: { type: Date },
  paymentAmount: { type: Number, default: 0 },
  denialReason: { type: String },
}, {
  timestamps: true,
});

const Claim = mongoose.model('Claim', claimSchema);

module.exports = Claim;