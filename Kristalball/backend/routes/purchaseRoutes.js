
const router = require('express').Router()
const controller = require('../controllers/purchaseController')
const auth = require('../middleware/authMiddleware')
const authorize = require('../middleware/rbacMiddleware')

router.post('/', auth, authorize(['Admin','Logistics Officer']), controller.createPurchase)
router.get('/', auth, controller.getPurchases)

module.exports = router
