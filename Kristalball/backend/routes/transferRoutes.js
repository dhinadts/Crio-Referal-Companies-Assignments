
const router = require('express').Router()
const controller = require('../controllers/transferController')
const auth = require('../middleware/authMiddleware')

router.post('/', auth, controller.createTransfer)
router.get('/', auth, controller.getTransfers)

module.exports = router
