const mongoose = require('mongoose')

const recordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Sales Revenue', 'Service Income', 'Consulting Fees',
        'Investment Returns', 'Rental Income', 'Commission',
        'Royalties', 'Grant', 'Loan Received',
        'Salaries', 'Rent', 'Utilities', 'Marketing', 'Advertising',
        'Travel', 'Office Supplies', 'Software & Subscriptions',
        'Hardware & Equipment', 'Maintenance & Repairs', 'Insurance',
        'Legal & Professional Fees', 'Taxes', 'Training & Development',
        'Logistics & Shipping', 'Raw Materials', 'Miscellaneous'
      ]
    },
    date: {
      type: Date,
      default: Date.now
    },
    notes: {
      type: String,
      trim: true,
      default: ''
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    isDeleted: {
      type: Boolean,
      default: false
    },
    deletedAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Record', recordSchema)