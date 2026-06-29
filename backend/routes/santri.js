const express = require("express");

const router = express.Router();

const db = require("../database");



// =====================
// GET SEMUA SANTRI
// =====================

router.get("/", (req,res)=>{


    db.query(

        "SELECT * FROM santri",

        (err,result)=>{


            if(err){

                return res.status(500).json(err);

            }


            res.json(result);


        }


    );


});





// =====================
// TAMBAH SANTRI
// =====================

router.post("/",(req,res)=>{


    const {nama_santri,kamar,status} = req.body;



    const sql = 
    "INSERT INTO santri (nama_santri,kamar,status) VALUES (?,?,?)";



    db.query(

        sql,

        [
            nama_santri,
            kamar,
            status
        ],


        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json(err);

            }



            res.json({

                message:"Data berhasil ditambahkan",

                id:result.insertId

            });


        }


    );



});







// =====================
// HAPUS SANTRI
// =====================

router.delete("/:id",(req,res)=>{


const id = req.params.id;



// hapus data hafalan milik santri dulu

db.query(

"DELETE FROM hafalan WHERE id_santri=?",

[id],


(err)=>{


if(err){

console.log(err);

return res.status(500).json(err);

}



// baru hapus santri

db.query(

"DELETE FROM santri WHERE id_santri=?",


[id],


(err,result)=>{


if(err){

console.log(err);

return res.status(500).json(err);

}



res.json({

message:"Data santri berhasil dihapus"

});


}


);



}


);



});





module.exports = router;