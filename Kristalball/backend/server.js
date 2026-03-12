
require('dotenv').config()
const express = require('express')
const cors = require('cors')

const authRoutes = require('./routes/authRoutes')
const purchaseRoutes = require('./routes/purchaseRoutes')
const transferRoutes = require('./routes/transferRoutes')
const assignmentRoutes = require('./routes/assignmentRoutes')
const expenditureRoutes = require('./routes/expenditureRoutes')
const dashboardRoutes = require('./routes/dashboardRoutes')

const app = express()
app.use(cors())
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/purchase', purchaseRoutes)
app.use('/transfer', transferRoutes)
app.use('/assignments', assignmentRoutes)
app.use('/expenditure', expenditureRoutes)
app.use('/dashboard', dashboardRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
