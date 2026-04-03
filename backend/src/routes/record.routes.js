const express = require('express')
const router = express.Router()
const recordController = require('../controllers/record.controller')
const authMiddleware = require('../middleware/auth.middleware')
const roleMiddleware = require('../middleware/role.middleware')
const { validateRecord } = require('../validators/record.validator')

router.post('/',                authMiddleware, roleMiddleware('admin'),            validateRecord, recordController.createRecord)
router.get('/',                 authMiddleware, roleMiddleware('admin', 'analyst'), recordController.getAllRecords)
router.get('/bin',              authMiddleware, roleMiddleware('admin'),            recordController.getDeletedRecords)
router.get('/:id',              authMiddleware, roleMiddleware('admin', 'analyst'), recordController.getRecordById)
router.put('/:id',              authMiddleware, roleMiddleware('admin'),            recordController.updateRecord)
router.delete('/:id',          authMiddleware, roleMiddleware('admin'),            recordController.deleteRecord)
router.patch('/:id/restore',   authMiddleware, roleMiddleware('admin'),            recordController.restoreRecord)
router.delete('/:id/permanent',authMiddleware, roleMiddleware('admin'),            recordController.permanentDelete)

module.exports = router