const express = require('express')
const router = express.Router()
const userController = require('../controllers/user.controller')
const authMiddleware = require('../middleware/auth.middleware')
const roleMiddleware = require('../middleware/role.middleware')

router.get('/',            authMiddleware, roleMiddleware('admin'), userController.getAllUsers)
router.get('/:id',         authMiddleware, roleMiddleware('admin'), userController.getUserById)
router.patch('/:id/role',  authMiddleware, roleMiddleware('admin'), userController.updateUserRole)
router.patch('/:id/status',authMiddleware, roleMiddleware('admin'), userController.updateUserStatus)
router.delete('/:id',      authMiddleware, roleMiddleware('admin'), userController.deleteUser)

module.exports = router