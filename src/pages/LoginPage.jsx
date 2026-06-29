import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import heroImage from "../assets/images/hafalan-baru.png";


function LoginPage() {


  const navigate = useNavigate();


  const [username,setUsername] = useState("");

  const [password,setPassword] = useState("");



  const handleLogin = () => {


    if(username === "" || password === ""){

      alert("Username dan password harus diisi");

      return;

    }




    axios.post(

      "http://localhost:5000/login",

      {

        username:username,

        password:password

      }

    )


    .then((res)=>{


      localStorage.setItem(

        "user",

        JSON.stringify(res.data.user)

      );



      navigate("/dashboard");



    })


    .catch((err)=>{


      alert(

        "Username atau password salah"

      );


      console.log(err);


    });



  };





  return (


    <div

    style={{

      minHeight:"100vh",

      display:"flex",

      background:"#f0fdf4"

    }}

    >





    <div

    style={{

      flex:1,

      display:"flex",

      justifyContent:"center",

      alignItems:"center",

      padding:"40px"

    }}

    >



    <img

    src={heroImage}

    alt="Santri"

    style={{

      width:"500px",

      maxWidth:"100%"

    }}

    />


    </div>








    <div

    style={{

      width:"500px",

      backgroundColor:"white",

      display:"flex",

      justifyContent:"center",

      alignItems:"center",

      boxShadow:"-10px 0 30px rgba(0,0,0,0.05)"

    }}

    >



    <div

    style={{

      width:"80%"

    }}

    >




    <h1

    style={{

      color:"#15803d",

      marginBottom:"10px"

    }}

    >

    HafalanKu

    </h1>




    <p

    style={{

      color:"#64748b",

      marginBottom:"35px"

    }}

    >

    Login untuk melanjutkan

    </p>





    <input

    type="text"

    placeholder="Username"

    value={username}

    onChange={(e)=>setUsername(e.target.value)}

    style={{

      width:"100%",

      padding:"15px",

      marginBottom:"15px",

      borderRadius:"12px",

      border:"1px solid #cbd5e1",

      fontSize:"16px"

    }}

    />






    <input

    type="password"

    placeholder="Password"

    value={password}

    onChange={(e)=>setPassword(e.target.value)}

    style={{

      width:"100%",

      padding:"15px",

      marginBottom:"20px",

      borderRadius:"12px",

      border:"1px solid #cbd5e1",

      fontSize:"16px"

    }}

    />







    <button

    onClick={handleLogin}

    style={{

      width:"100%",

      padding:"15px",

      border:"none",

      borderRadius:"12px",

      backgroundColor:"#15803d",

      color:"white",

      fontSize:"16px",

      fontWeight:"bold",

      cursor:"pointer"

    }}

    >

    Login

    </button>





    <p

    style={{

      textAlign:"center",

      marginTop:"20px",

      color:"#64748b"

    }}

    >

    Lupa Password?

    </p>





    </div>


    </div>




    </div>


  );


}


export default LoginPage;