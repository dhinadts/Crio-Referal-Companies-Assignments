
const pool = require('../config/db')

exports.createPurchase = async(req,res)=>{
  const {equipment_id, base_id, quantity} = req.body

  const result = await pool.query(
    'INSERT INTO purchases(equipment_id,base_id,quantity,created_by) VALUES($1,$2,$3,$4) RETURNING *',
    [equipment_id,base_id,quantity,req.user.id]
  )

  res.json(result.rows[0])
}

exports.getPurchases = async(req,res)=>{
  const result = await pool.query('SELECT * FROM purchases ORDER BY created_at DESC')
  res.json(result.rows)
}
