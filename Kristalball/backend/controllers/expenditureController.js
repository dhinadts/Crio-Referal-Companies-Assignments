
const pool = require('../config/db')

exports.createExpenditure = async(req,res)=>{
  const {equipment_id, base_id, quantity, reason} = req.body

  const result = await pool.query(
    'INSERT INTO expenditures(equipment_id,base_id,quantity,reason,created_by) VALUES($1,$2,$3,$4,$5) RETURNING *',
    [equipment_id,base_id,quantity,reason,req.user.id]
  )

  res.json(result.rows[0])
}

exports.getExpenditures = async(req,res)=>{
  const result = await pool.query('SELECT * FROM expenditures')
  res.json(result.rows)
}
