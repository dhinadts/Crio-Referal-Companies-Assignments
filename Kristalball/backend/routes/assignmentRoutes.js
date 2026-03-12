
const router = require('express').Router()
const controller = require('../controllers/assignmentController')
const auth = require('../middleware/authMiddleware')

router.post('/', auth, controller.createAssignment)
router.get('/', auth, controller.getAssignments)

module.exports = router
