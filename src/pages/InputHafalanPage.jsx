import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";


function InputHafalanPage() {


const [santri,setSantri] = useState([]);

const [hafalan,setHafalan] = useState([]);


const [form,setForm] = useState({

id_santri:"",

tanggal:"",

juz:"",

surat:"",

catatan:""

});





// ambil data santri

const getSantri = ()=>{


axios.get("http://localhost:5000/santri")

.then((res)=>{

setSantri(res.data);

})


.catch((err)=>{

console.log(err);

});


};







// ambil data hafalan

const getHafalan = ()=>{


axios.get("http://localhost:5000/hafalan")

.then((res)=>{

setHafalan(res.data);

})


.catch((err)=>{

console.log(err);

});


};







useEffect(()=>{


getSantri();

getHafalan();


},[]);









const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:e.target.value


});


};







const simpanHafalan=()=>{


if(

form.id_santri===""

||

form.tanggal===""

||

form.juz===""

||

form.surat===""

){


alert("Data belum lengkap");

return;


}






axios.post(

"http://localhost:5000/hafalan",

form


)

.then(()=>{


alert("Hafalan berhasil disimpan");



setForm({

id_santri:"",

tanggal:"",

juz:"",

surat:"",

catatan:""

});



getHafalan();



})

.catch((err)=>{


console.log(err);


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

Input Hafalan

</h1>






<div

style={{

backgroundColor:"white",

padding:"25px",

borderRadius:"12px"

}}

>




<select

name="id_santri"

value={form.id_santri}

onChange={handleChange}


style={{

width:"100%",

padding:"12px",

marginBottom:"10px"

}}

>


<option value="">

Pilih Nama Santri

</option>



{

santri.map((item)=>(


<option

key={item.id_santri}

value={item.id_santri}

>


{item.nama_santri}


</option>


))


}


</select>







<input

list="juzList"

type="text"

name="juz"

placeholder="Cari Juz"

value={form.juz}

onChange={handleChange}

style={{

width:"100%",

padding:"12px",

marginBottom:"10px"

}}

/>


<datalist id="juzList">

<option value="1"/>

<option value="2"/>

<option value="3"/>

<option value="4"/>

<option value="5"/>

<option value="6"/>

<option value="7"/>

<option value="8"/>

<option value="9"/>

<option value="10"/>

<option value="11"/>

<option value="12"/>

<option value="13"/>

<option value="14"/>

<option value="15"/>

<option value="16"/>

<option value="17"/>

<option value="18"/>

<option value="19"/>

<option value="20"/>

<option value="21"/>

<option value="22"/>

<option value="23"/>

<option value="24"/>

<option value="25"/>

<option value="26"/>

<option value="27"/>

<option value="28"/>

<option value="29"/>

<option value="30"/>

</datalist>


<input

list="suratList"

type="text"

name="surat"

placeholder="Cari Surat"

value={form.surat}

onChange={handleChange}


style={{

width:"100%",

padding:"12px",

marginBottom:"10px"

}}

/>


<datalist id="suratList">

<option value="Al Fatihah"/>

<option value="Al Baqarah"/>

<option value="Ali Imran"/>

<option value="An Nisa"/>

<option value="Al Maidah"/>

<option value="Al An'am"/>

<option value="Al A'raf"/>

<option value="Al Anfal"/>

<option value="At Taubah"/>

<option value="Yunus"/>

<option value="Hud"/>

<option value="Yusuf"/>

<option value="Ar Ra'd"/>

<option value="Ibrahim"/>

<option value="Al Hijr"/>

<option value="An Nahl"/>

<option value="Al Isra"/>

<option value="Al Kahfi"/>

<option value="Maryam"/>

<option value="Thaha"/>

<option value="Al Anbiya"/>

<option value="Al Hajj"/>

<option value="Al Mukminun"/>

<option value="Yasin"/>

<option value="Ar Rahman"/>

<option value="Al Waqiah"/>

<option value="Al Mulk"/>

<option value="An Naba"/>

<option value="An Naziat"/>

<option value="Al Ikhlas"/>

<option value="Al Falaq"/>

<option value="An Nas"/>

</datalist>







<textarea

name="catatan"

placeholder="Catatan"

value={form.catatan}

onChange={handleChange}


style={{

width:"100%",

padding:"12px",

marginBottom:"10px"

}}


/>







<input

type="date"

name="tanggal"

value={form.tanggal}

onChange={handleChange}


style={{

width:"100%",

padding:"12px"

}}


/>







<button

onClick={simpanHafalan}


style={{

marginTop:"20px",

padding:"12px 20px",

backgroundColor:"#22c55e",

color:"white",

border:"none",

borderRadius:"10px",

cursor:"pointer"

}}

>


Simpan


</button>






</div>









<table

style={{

width:"100%",

marginTop:"30px",

backgroundColor:"white",

borderCollapse:"collapse",

textAlign:"center"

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

Juz

</th>


<th style={{padding:"15px"}}>

Surat

</th>

<th style={{padding:"15px"}}>

Catatan

</th>

<th style={{padding:"15px"}}>

Tanggal

</th>


</tr>


</thead>






<tbody>


{

hafalan.map((item,index)=>(


<tr key={item.id_hafalan}>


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


{item.juz}

</td>




<td

style={{

padding:"15px",

textAlign:"center"

}}

>


{item.surat}

</td>


<td

style={{

padding:"15px",

textAlign:"center"

}}

>


{item.catatan}

</td>


<td

style={{

padding:"15px",

textAlign:"center"

}}

>
  

{item.tanggal?.substring(0,10)}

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



export default InputHafalanPage;