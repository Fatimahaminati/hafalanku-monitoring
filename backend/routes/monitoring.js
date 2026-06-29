const express = require("express");
const router = express.Router();

const db = require("../database");


// ambil monitoring berdasarkan santri

router.get("/:id_santri",(req,res)=>{


    const id = req.params.id_santri;


    const sql = `

    SELECT

    santri.nama_santri,

    hafalan.juz,

    hafalan.surat,

    DATE_FORMAT(hafalan.tanggal,'%Y-%m-%d') AS tanggal,

    hafalan.catatan


    FROM hafalan


    JOIN santri


    ON hafalan.id_santri = santri.id_santri


    WHERE santri.id_santri = ?


    ORDER BY hafalan.id_hafalan DESC

    `;



    db.query(

        sql,

        [id],


        (err,result)=>{


            if(err){

                return res.status(500).json(err);

            }


            res.json(result);


        }


    );


});


module.exports = router;