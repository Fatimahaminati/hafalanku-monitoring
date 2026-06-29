const express = require("express");
const router = express.Router();

const db = require("../database");


// ambil data dashboard
router.get("/", (req,res)=>{


    const data = {};


    // jumlah santri
    db.query(
        "SELECT COUNT(*) AS total FROM santri",
        (err,result)=>{

            if(err){
                return res.status(500).json(err);
            }

            data.totalSantri = result[0].total;



            // jumlah hafalan
            db.query(
                "SELECT COUNT(*) AS total FROM hafalan",
                (err,result)=>{


                    if(err){
                        return res.status(500).json(err);
                    }


                    data.totalHafalan = result[0].total;



                    // hafalan hari ini
                    db.query(
                        "SELECT COUNT(*) AS total FROM hafalan WHERE DATE(tanggal)=CURDATE()",
                        (err,result)=>{


                            if(err){
                                return res.status(500).json(err);
                            }


                            data.setoranHariIni = result[0].total;


                            res.json(data);


                        }
                    );



                }
            );



        }
    );


});


module.exports = router;