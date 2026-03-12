
const pool = require('../config/db')

exports.getDashboard = async(req,res)=>{

  const purchases = await pool.query('SELECT SUM(quantity) FROM purchases')
  const transfersIn = await pool.query('SELECT SUM(quantity) FROM transfers')
  const assignments = await pool.query('SELECT SUM(quantity) FROM assignments')
  const expenditures = await pool.query('SELECT SUM(quantity) FROM expenditures')

  res.json({
    purchases: purchases.rows[0].sum || 0,
    transfers: transfersIn.rows[0].sum || 0,
    assignments: assignments.rows[0].sum || 0,
    expenditures: expenditures.rows[0].sum || 0
  })
}
