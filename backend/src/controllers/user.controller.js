const userService = require('../services/user.service')

const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers()
    res.status(200).json({ users })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id)
    res.status(200).json({ user })
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

const updateUserRole = async (req, res) => {
  try {
    const user = await userService.updateUserRole(req.params.id, req.body.role)
    res.status(200).json({ message: 'Role updated successfully', user })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const updateUserStatus = async (req, res) => {
  try {
    const user = await userService.updateUserStatus(req.params.id, req.body.status)
    res.status(200).json({ message: 'Status updated successfully', user })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

const deleteUser = async (req, res) => {
  try {
    const result = await userService.deleteUser(req.params.id)
    res.status(200).json(result)
  } catch (error) {
    res.status(404).json({ error: error.message })
  }
}

module.exports = { getAllUsers, getUserById, updateUserRole, updateUserStatus, deleteUser }