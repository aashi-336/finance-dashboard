const recordService = require('../services/record.service')

const createRecord = async (req, res) => {
  try {
    const record = await recordService.createRecord(req.body, req.user._id)
    res.status(201).json({ message: 'Record created successfully', record })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const getAllRecords = async (req, res) => {
  try {
    const result = await recordService.getAllRecords(req.query)
    res.status(200).json(result)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const getDeletedRecords = async (req, res) => {
  try {
    const records = await recordService.getDeletedRecords()
    res.status(200).json({ count: records.length, records })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const getRecordById = async (req, res) => {
  try {
    const record = await recordService.getRecordById(req.params.id)
    res.status(200).json({ record })
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

const updateRecord = async (req, res) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body)
    res.status(200).json({ message: 'Record updated successfully', record })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const deleteRecord = async (req, res) => {
  try {
    const result = await recordService.deleteRecord(req.params.id)
    res.status(200).json(result)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

const restoreRecord = async (req, res) => {
  try {
    const result = await recordService.restoreRecord(req.params.id)
    res.status(200).json(result)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

const permanentDelete = async (req, res) => {
  try {
    const result = await recordService.permanentDelete(req.params.id)
    res.status(200).json(result)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

module.exports = {
  createRecord, getAllRecords, getDeletedRecords,
  getRecordById, updateRecord, deleteRecord,
  restoreRecord, permanentDelete
}