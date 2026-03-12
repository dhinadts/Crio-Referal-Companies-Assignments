
const router = require('express').Router()
const controller = require('../controllers/expenditureController')
const auth = require('../middleware/authMiddleware')

router.post('/', auth, controller.createExpenditure)
router.get('/', auth, controller.getExpenditures)

module.exports = router
