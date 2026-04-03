const Record = require('../models/Record')

const createRecord = async (data, userId) => {
  const record = await Record.create({ ...data, createdBy: userId })
  return record
}

const getAllRecords = async (filters = {}) => {
  const query = { isDeleted: false }

  if (filters.type) query.type = filters.type
  if (filters.category) query.category = filters.category
  if (filters.search) {
    query.$or = [
      { notes: new RegExp(filters.search, 'i') },
      { category: new RegExp(filters.search, 'i') }
    ]
  }
  if (filters.from || filters.to) {
    query.date = {}
    if (filters.from) query.date.$gte = new Date(filters.from)
    if (filters.to)   query.date.$lte = new Date(filters.to)
  }

  const page  = parseInt(filters.page)  || 1
  const limit = parseInt(filters.limit) || 10
  const skip  = (page - 1) * limit

  const total   = await Record.countDocuments(query)
  const records = await Record.find(query)
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)

  return { total, page, limit, totalPages: Math.ceil(total / limit), records }
}

const getDeletedRecords = async () => {
  return await Record.find({ isDeleted: true })
    .populate('createdBy', 'name email')
    .sort({ deletedAt: -1 })
}

const getRecordById = async (id) => {
  const record = await Record.findOne({ _id: id, isDeleted: false })
    .populate('createdBy', 'name email')
  if (!record) throw new Error('Record not found')
  return record
}

const updateRecord = async (id, data) => {
  const record = await Record.findOneAndUpdate(
    { _id: id, isDeleted: false },
    data,
    { new: true }
  )
  if (!record) throw new Error('Record not found')
  return record
}

const deleteRecord = async (id) => {
  const record = await Record.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true, deletedAt: new Date() },
    { new: true }
  )
  if (!record) throw new Error('Record not found')
  return { message: 'Record moved to bin' }
}

const restoreRecord = async (id) => {
  const record = await Record.findOneAndUpdate(
    { _id: id, isDeleted: true },
    { isDeleted: false, deletedAt: null },
    { new: true }
  )
  if (!record) throw new Error('Record not found in bin')
  return { message: 'Record restored successfully', record }
}

const permanentDelete = async (id) => {
  const record = await Record.findOneAndDelete({ _id: id, isDeleted: true })
  if (!record) throw new Error('Record not found in bin')
  return { message: 'Record permanently deleted' }
}

module.exports = {
  createRecord, getAllRecords, getDeletedRecords,
  getRecordById, updateRecord, deleteRecord,
  restoreRecord, permanentDelete
}