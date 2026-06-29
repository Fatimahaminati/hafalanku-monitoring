import Layout from "../layouts/Layout";
import { useEffect, useState } from "react";
import axios from "axios";


function DashboardPage() {


const [dashboard,setDashboard] = useState({
  totalSantri:0,
  totalHafalan:0,
  setoranHariIni:0
});


const [hafalanTerbaru,setHafalanTerbaru] = useState([]);


const [user,setUser] = useState(null);




useEffect(()=>{


const dataUser = localStorage.getItem("user");


if(dataUser){

setUser(JSON.parse(dataUser));

}



axios.get("http://localhost:5000/dashboard")

.then(res=>{

setDashboard(res.data);

})

.catch(err=>{

console.log(err);

});





axios.get("http://localhost:5000/hafalan")

.then(res=>{

setHafalanTerbaru(
res.data.slice(0,3)
);

})

.catch(err=>{

console.log(err);

});



},[]);






return (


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

fontSize:"32px",

color:"#14532d"

}}

>

Dashboard Monitoring Hafalan

</h1>




<p

style={{

color:"#64748b",

marginBottom:"30px"

}}

>

Assalamu'alaikum, {user?.nama || "User"} 👋

</p>






<div

style={{

display:"grid",

gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",

gap:"20px"

}}

>



{

[

{
judul:"Total Santri",
nilai:dashboard.totalSantri
},


{
judul:"Total Hafalan",
nilai:dashboard.totalHafalan
},


{
judul:"Rata-rata Progress",
nilai:"0%"
},


{
judul:"Setoran Hari Ini",
nilai:dashboard.setoranHariIni
}


].map((item,index)=>(


<div

key={index}

style={{

backgroundColor:"white",

padding:"25px",

borderRadius:"16px",

borderLeft:"5px solid #22c55e",

boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

}}

>


<h3

style={{

color:"#64748b"

}}

>

{item.judul}

</h3>



<h2

style={{

color:"#14532d",

fontSize:"32px"

}}

>

{item.nilai}

</h2>



</div>


))


}



</div>









<div

style={{

backgroundColor:"white",

padding:"25px",

borderRadius:"16px",

marginTop:"30px",

boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

}}

>



<h3 style={{color:"#14532d"}}>

Progress Hafalan Bulanan

</h3>



<p>

Grafik akan dikembangkan setelah data bulanan tersedia

</p>



</div>









<div

style={{

display:"grid",

gridTemplateColumns:"1fr 1fr",

gap:"20px",

marginTop:"30px"

}}

>



<div

style={{

backgroundColor:"white",

padding:"20px",

borderRadius:"16px",

boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

}}

>


<h3 style={{color:"#14532d"}}>

Setoran Terbaru

</h3>



{

hafalanTerbaru.map((item,index)=>(


<p key={index}>

📖 {item.nama_santri} - {item.surat}

</p>


))

}



{

hafalanTerbaru.length===0 &&

<p>

Belum ada data hafalan

</p>

}


</div>









<div

style={{

backgroundColor:"white",

padding:"20px",

borderRadius:"16px",

boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

}}

>


<h3 style={{color:"#14532d"}}>

Aktivitas Terbaru

</h3>



{

hafalanTerbaru.map((item,index)=>(


<div key={index}>


<p>

✅ {item.nama_santri} menyetor hafalan

</p>


<p

style={{

color:"#64748b",

fontSize:"14px"

}}

>

{item.surat} - Juz {item.juz}

</p>



</div>


))

}




{

hafalanTerbaru.length===0 &&

<p>

Belum ada aktivitas

</p>

}



</div>




</div>



</div>



</Layout>


);


}


export default DashboardPage;