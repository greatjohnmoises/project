const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/',(req,res)=>{
    db.query("SELECT * FROM users",(err,result)=>{
       if (err) return res.status(500).json(err);
       res.json(result);
    });
});

router.post('/',(req,res)=>{
    const {name,email} =  req.body;
    
    db.query("INSERT INTO users (name,email) VALUES (?,?)",[name,email],
        (err,result)=>{
            if (err) return res.status(500).json(err);
             
            res.json({
                message:"User Created",
            });
        }

    
    );
});
module.exports = router;