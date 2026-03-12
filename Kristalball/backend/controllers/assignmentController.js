
const pool = require('../config/db')

exports.createAssignment = async(req,res)=>{
  const {equipment_id, base_id, quantity, personnel} = req.body

  const result = await pool.query(
    'INSERT INTO assignments(equipment_id,base_id,quantity,personnel,created_by) VALUES($1,$2,$3,$4,$5) RETURNING *',
    [equipment_id,base_id,quantity,personnel,req.user.id]
  )

  res.json(result.rows[0])
}

exports.getAssignments = async(req,res)=>{
  const result = await pool.query('SELECT * FROM assignments')
  res.json(result.rows)
}
