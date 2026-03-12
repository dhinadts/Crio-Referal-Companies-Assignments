
const pool = require('../config/db')

exports.createTransfer = async(req,res)=>{
  const {equipment_id, from_base_id, to_base_id, quantity} = req.body

  const result = await pool.query(
    'INSERT INTO transfers(equipment_id,from_base_id,to_base_id,quantity,created_by) VALUES($1,$2,$3,$4,$5) RETURNING *',
    [equipment_id,from_base_id,to_base_id,quantity,req.user.id]
  )

  res.json(result.rows[0])
}

exports.getTransfers = async(req,res)=>{
  const result = await pool.query('SELECT * FROM transfers ORDER BY created_at DESC')
  res.json(result.rows)
}
