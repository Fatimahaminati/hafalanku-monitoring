import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";


function DataSantriPage() {


  const [santri, setSantri] = useState([]);

  const [nama, setNama] = useState("");

  const [kamar, setKamar] = useState("");




  // mengambil data santri

  const getSantri = () => {


    axios.get("http://localhost:5000/santri")

    .then((res)=>{

      setSantri(res.data);

    })


    .catch((err)=>{

      console.log(err);

    });


  };





  useEffect(()=>{


    getSantri();


  },[]);








  // tambah santri

  const tambahSantri = () => {



    if(nama === "" || kamar === ""){


      alert("Nama dan kamar harus diisi");

      return;


    }



    axios.post(

      "http://localhost:5000/santri",

      {

        nama_santri:nama,

        kamar:kamar,

        status:"Aktif"

      }

    )

    .then(()=>{


      alert("Data berhasil ditambahkan");


      setNama("");

      setKamar("");


      getSantri();



    })

    .catch((err)=>{


      console.log(err);


    });


  };







  // hapus santri

  const hapusSantri=(id)=>{


const yakin = window.confirm(
"Apakah yakin ingin menghapus data santri ini?"
);


if(!yakin){

return;

}



axios.delete(

`http://localhost:5000/santri/${id}`

)

.then(()=>{


alert("Data berhasil dihapus");


// ambil ulang data dari database

getSantri();


})

.catch((err)=>{


console.log(err);


alert("Gagal menghapus data");


});


};







return (


<div style={{display:"flex"}}>



<Sidebar />




<div

style={{

padding:"30px",

flex:1,

backgroundColor:"#f0fdf4",

minHeight:"100vh"

}}

>




<h1

style={{

color:"#14532d",

marginBottom:"25px"

}}

>

Data Santri

</h1>






<div

style={{

display:"flex",

flexDirection:"column",

gap:"10px",

marginBottom:"20px"

}}

>




<input

type="text"

placeholder="Nama Santri"

value={nama}

onChange={(e)=>setNama(e.target.value)}

style={{

padding:"12px",

borderRadius:"10px",

border:"1px solid #cbd5e1",

fontSize:"14px",

width:"250px"

}}


/>






<input

type="text"

placeholder="Kamar"

value={kamar}

onChange={(e)=>setKamar(e.target.value)}

style={{

padding:"12px",

borderRadius:"10px",

border:"1px solid #cbd5e1",

fontSize:"14px",

width:"250px"

}}


/>



</div>







<button

onClick={tambahSantri}

style={{

marginTop:"20px",

marginBottom:"20px",

padding:"12px 20px",

backgroundColor:"#22c55e",

color:"white",

border:"none",

borderRadius:"10px",

cursor:"pointer",

fontWeight:"bold",

fontSize:"14px"

}}

>

+ Tambah Santri

</button>







<table

style={{

width:"100%",

borderCollapse:"collapse",

backgroundColor:"white",

textAlign:"center",

borderRadius:"12px",

overflow:"hidden",

boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

}}

>




<thead>


<tr

style={{

backgroundColor:"#15803d",

color:"white"

}}

>



<th style={{padding:"15px"}}>

No

</th>



<th style={{padding:"15px"}}>

Nama Santri

</th>



<th style={{padding:"15px"}}>

Kamar

</th>



<th style={{padding:"15px"}}>

Status

</th>



<th style={{padding:"15px"}}>

Aksi

</th>



</tr>



</thead>







<tbody>



{

santri.map((item,index)=>(


<tr


key={item.id_santri}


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

padding:"15px",

textAlign:"center"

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


{item.kamar}

</td>





<td

style={{

padding:"15px",

textAlign:"center"

}}

>



<span


style={{

backgroundColor:"#dcfce7",

color:"#166534",

padding:"6px 12px",

borderRadius:"20px",

fontSize:"13px",

fontWeight:"bold"

}}


>

{item.status}

</span>



</td>






<td

style={{

padding:"15px",

textAlign:"center"

}}

>


<button

onClick={()=>hapusSantri(item.id_santri)}

style={{

backgroundColor:"#fee2e2",

color:"#dc2626",

border:"none",

padding:"10px",

borderRadius:"8px",

cursor:"pointer",

display:"flex",

alignItems:"center",

justifyContent:"center",

margin:"auto"

}}

title="Hapus data"

>

🗑️

</button>


</td>






</tr>



))


}



</tbody>







</table>







</div>



</div>


);


}


export default DataSantriPage;