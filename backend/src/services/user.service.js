const User = require('../models/User')

const getAllUsers = async () => {
  return await User.find().select('-password')
}

const getUserById = async (id) => {
  const user = await User.findById(id).select('-password')
  if (!user) throw new Error('User not found')
  return user
}

const updateUserRole = async (id, role) => {
  const allowedRoles = ['viewer', 'analyst', 'admin']
  if (!allowedRoles.includes(role)) {
    throw new Error('Invalid role')
  }

  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true }
  ).select('-password')

  if (!user) throw new Error('User not found')
  return user
}

const updateUserStatus = async (id, status) => {
  const allowedStatuses = ['active', 'inactive']
  if (!allowedStatuses.includes(status)) {
    throw new Error('Status must be active or inactive')
  }

  const user = await User.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  ).select('-password')

  if (!user) throw new Error('User not found')
  return user
}

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id)
  if (!user) throw new Error('User not found')
  return { message: 'User deleted successfully' }
}

module.exports = { getAllUsers, getUserById, updateUserRole, updateUserStatus, deleteUser }