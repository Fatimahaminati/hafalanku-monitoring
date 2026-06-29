const express = require("express");

const router = express.Router();

const db = require("../database");



router.post("/", (req,res)=>{


const {username,password} = req.body;



const sql = `

SELECT *

FROM users

WHERE username=? AND password=?

`;



db.query(

sql,

[
username,
password
],


(err,result)=>{


if(err){

return res.status(500).json(err);

}



if(result.length === 0){


return res.status(401).json({

message:"Username atau password salah"

});


}



res.json({

message:"Login berhasil",

user:result[0]

});


}


);


});



module.exports = router;