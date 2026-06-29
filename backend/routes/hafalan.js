const express = require("express");

const router = express.Router();

const db = require("../database");



// GET semua hafalan

router.get("/",(req,res)=>{


const sql = `

SELECT 
hafalan.id_hafalan,
santri.nama_santri,
DATE_FORMAT(hafalan.tanggal,'%Y-%m-%d') AS tanggal,
hafalan.juz,
hafalan.surat,
hafalan.catatan

FROM hafalan

JOIN santri

ON hafalan.id_santri = santri.id_santri

`;



db.query(sql,(err,result)=>{


if(err){

return res.status(500).json(err);

}


res.json(result);


});


});

// POST tambah hafalan

router.post("/",(req,res)=>{


    const {

        id_santri,

        tanggal,

        juz,

        surat,

        catatan


    } = req.body;




    const sql = `

    INSERT INTO hafalan

    (id_santri,tanggal,juz,surat,catatan)

    VALUES (?,?,?,?,?)

    `;



    db.query(

        sql,

        [

        id_santri,

        tanggal,

        juz,

        surat,

        catatan

        ],


        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json(err);

            }



            res.json({

                message:"Hafalan berhasil disimpan"

            });


        }


    );


});





module.exports = router;