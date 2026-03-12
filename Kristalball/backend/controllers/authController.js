
const pool = require('../config/db')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.login = async (req,res)=>{
  const {email,password} = req.body

  const user = await pool.query("SELECT * FROM users WHERE email=$1",[email])

  if(user.rows.length === 0){
    return res.status(404).json({message:"User not found"})
  }

  const valid = await bcrypt.compare(password,user.rows[0].password)
  if(!valid){
    return res.status(401).json({message:"Invalid password"})
  }

  const token = jwt.sign(
    {id:user.rows[0].id, role:user.rows[0].role, base_id:user.rows[0].base_id},
    process.env.JWT_SECRET,
    {expiresIn:"1d"}
  )

  res.json({token})
}
