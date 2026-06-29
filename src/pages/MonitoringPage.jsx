import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../layouts/Layout";


function MonitoringPage() {


  const [santri, setSantri] = useState([]);

  const [idSantri, setIdSantri] = useState("");

  const [dataHafalan, setDataHafalan] = useState([]);



  // ambil semua santri

  useEffect(()=>{


    axios
    .get("http://localhost:5000/santri")

    .then((res)=>{

      setSantri(res.data);

    })

    .catch((err)=>{

      console.log(err);

    });


  },[]);





  // ambil monitoring ketika santri dipilih

  const pilihSantri = (id)=>{


    setIdSantri(id);



    axios

    .get(`http://localhost:5000/monitoring/${id}`)


    .then((res)=>{


      setDataHafalan(res.data);


    })


    .catch((err)=>{


      console.log(err);


    });


  };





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

        color:"#14532d",

        marginBottom:"25px"

      }}

      >

      Monitoring Hafalan

      </h1>





      <div

      style={{

        backgroundColor:"white",

        padding:"25px",

        borderRadius:"16px",

        boxShadow:"0 4px 12px rgba(0,0,0,0.08)",

        marginBottom:"25px"

      }}

      >



      <h3 style={{color:"#14532d"}}>

      Pilih Santri

      </h3>



      <select


      value={idSantri}


      onChange={(e)=>pilihSantri(e.target.value)}


      style={{

        width:"100%",

        padding:"12px",

        borderRadius:"10px",

        border:"1px solid #cbd5e1",

        marginTop:"10px"

      }}


      >


      <option value="">

        -- Pilih Santri --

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


      </div>







      {

      dataHafalan.length > 0 &&


      <>


      <div

      style={{

        backgroundColor:"white",

        padding:"25px",

        borderRadius:"16px",

        marginBottom:"25px",

        boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

      }}

      >


      <h3 style={{color:"#14532d"}}>

      Ringkasan Hafalan

      </h3>



      <h1

      style={{

        color:"#22c55e",

        fontSize:"40px"

      }}

      >

      {dataHafalan.length}

      </h1>



      <p>

      Total Surat Dihafalkan

      </p>



      </div>







      <div

      style={{

        backgroundColor:"white",

        padding:"25px",

        borderRadius:"16px",

        boxShadow:"0 4px 12px rgba(0,0,0,0.08)"

      }}

      >



      <h3 style={{color:"#14532d"}}>

      Riwayat Hafalan

      </h3>



      <table

      style={{

        width:"100%",

        borderCollapse:"collapse",

        marginTop:"20px"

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

      Tanggal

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


      </tr>


      </thead>






      <tbody>


      {

      dataHafalan.map((item,index)=>(


        <tr

        key={index}

        style={{

          borderBottom:"1px solid #e2e8f0"

        }}

        >


        <td style={{padding:"15px",textAlign:"center"}}>

        {index+1}

        </td>


        <td style={{padding:"15px",textAlign:"center"}}>

        {item.tanggal}

        </td>


        <td style={{padding:"15px",textAlign:"center"}}>

        {item.juz}

        </td>


        <td style={{padding:"15px"}}>

        {item.surat}

        </td>


        <td style={{padding:"15px"}}>

        {item.catatan}

        </td>


        </tr>


      ))

      }



      </tbody>



      </table>


      </div>


      </>


      }



      </div>


    </Layout>


  );


}


export default MonitoringPage;