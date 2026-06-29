const express = require("express");

const router = express.Router();

const db = require("../database");



router.get("/", (req,res)=>{


const sql = `

SELECT

santri.nama_santri,

COUNT(hafalan.id_hafalan) AS jumlah_hafalan,

MAX(hafalan.tanggal) AS terakhir_setoran,

(
SELECT surat
FROM hafalan h2
WHERE h2.id_santri = santri.id_santri
ORDER BY tanggal DESC
LIMIT 1
) AS surat_terakhir


FROM santri

LEFT JOIN hafalan

ON santri.id_santri = hafalan.id_santri


GROUP BY santri.id_santri


`;



db.query(sql,(err,result)=>{


if(err){

return res.status(500).json(err);

}


res.json(result);


});


});



module.exports = router;