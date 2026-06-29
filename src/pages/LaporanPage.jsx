import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import axios from "axios";


function LaporanPage(){


const [laporan,setLaporan] = useState([]);




useEffect(()=>{


axios.get("http://localhost:5000/laporan")

.then(res=>{

setLaporan(res.data);

})

.catch(err=>{

console.log(err);

});


},[]);






const cetakLaporan = () => {

window.print();

};





return(


<Layout>


<div

style={{

flex:1,

backgroundColor:"#f0fdf4",

minHeight:"100vh",

padding:"30px"

}}

>



<h1

style={{

color:"#14532d",

marginBottom:"25px"

}}

>

Laporan Hafalan

</h1>





<button

onClick={cetakLaporan}

style={{

marginBottom:"20px",

padding:"12px 20px",

backgroundColor:"#22c55e",

color:"white",

border:"none",

borderRadius:"10px",

cursor:"pointer",

fontWeight:"bold"

}}

>

Cetak Laporan

</button>







<div

style={{

backgroundColor:"white",

borderRadius:"12px",

overflow:"hidden",

boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

}}

>




<table

style={{

width:"100%",

borderCollapse:"collapse"

}}

>



<thead>


<tr

style={{

backgroundColor:"#15803d",

color:"white"

}}

>


<th style={{padding:"15px",textAlign:"center"}}>

No

</th>


<th style={{padding:"15px",textAlign:"center"}}>

Nama Santri

</th>


<th style={{padding:"15px",textAlign:"center"}}>

Jumlah Hafalan

</th>


<th style={{padding:"15px",textAlign:"center"}}>

Surat Terakhir

</th>


<th style={{padding:"15px",textAlign:"center"}}>

Tanggal Setoran

</th>


</tr>


</thead>





<tbody>


{

laporan.map((item,index)=>(


<tr

key={index}

style={{

borderBottom:"1px solid #e2e8f0"

}}

>



<td

style={{

padding:"15px",

textAlign:"center"

}}

>

{index+1}

</td>




<td

style={{

padding:"15px"

}}

>

{item.nama_santri}

</td>




<td

style={{

padding:"15px",

textAlign:"center"

}}

>

{item.jumlah_hafalan}

</td>




<td

style={{

padding:"15px"

}}

>

{item.surat_terakhir || "-"}

</td>




<td

style={{

padding:"15px",

textAlign:"center"

}}

>

{

item.terakhir_setoran

?

new Date(item.terakhir_setoran)
.toLocaleDateString("id-ID")

:

"-"

}


</td>



</tr>


))


}



{

laporan.length===0 &&

<tr>

<td

colSpan="5"

style={{

padding:"20px",

textAlign:"center"

}}

>

Belum ada data laporan

</td>

</tr>

}



</tbody>




</table>



</div>



</div>



</Layout>


);


}



export default LaporanPage;