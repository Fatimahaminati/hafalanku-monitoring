const mysql = require("mysql");


const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "",
    database: "monitoring_hafalan"

});


db.connect((err)=>{

    if(err){
        console.log("Database gagal terkoneksi");
        console.log(err);
    }
    else{
        console.log("Database berhasil terkoneksi");
    }

});


module.exports = db;