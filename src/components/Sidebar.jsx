import { NavLink, useNavigate } from "react-router-dom";

import {
  FaHome,
  FaUsers,
  FaBook,
  FaChartLine,
  FaFileAlt,
  FaUser,
  FaSignOutAlt
} from "react-icons/fa";


function Sidebar({ collapsed }) {

  const navigate = useNavigate();


  const handleLogout = () => {

    const yakin = window.confirm(
      "Apakah Anda yakin ingin logout?"
    );


    if (yakin) {
      navigate("/login");
    }

  };


  const menuStyle = ({ isActive }) => ({
    color: "white",
    textDecoration: "none",
    padding: "12px",
    borderRadius: "10px",
    backgroundColor: isActive 
      ? "#15803d" 
      : "transparent",

    display: "flex",
    alignItems: "center",
    gap: "12px",

    fontSize: "16px"
  });



  return (

    <div

      style={{

        width: collapsed ? "80px" : "250px",

        transition: "0.3s",

        backgroundColor: "#14532d",

        color: "white",

        minHeight: "100vh",

        padding: "25px",

        boxSizing: "border-box",

      }}

    >


      {/* LOGO */}

      <h2

        style={{

          marginBottom: "40px",

          textAlign: "center",

          fontSize:"22px"

        }}

      >

        {collapsed ? "📖" : "📖 HafalanKu"}

      </h2>



      <div

        style={{

          display:"flex",

          flexDirection:"column",

          gap:"20px",

          height:"90%",

        }}

      >



        {/* DASHBOARD */}

        <NavLink

          to="/dashboard"

          end

          style={menuStyle}

        >

          <FaHome />

          {!collapsed && "Dashboard"}

        </NavLink>





        {/* DATA SANTRI */}

        <NavLink

          to="/data-santri"

          style={menuStyle}

        >

          <FaUsers />

          {!collapsed && "Data Santri"}

        </NavLink>





        {/* INPUT HAFALAN */}

        <NavLink

          to="/input-hafalan"

          style={menuStyle}

        >

          <FaBook />

          {!collapsed && "Input Hafalan"}

        </NavLink>





        {/* MONITORING */}

        <NavLink

          to="/monitoring"

          style={menuStyle}

        >

          <FaChartLine />

          {!collapsed && "Monitoring"}

        </NavLink>





        {/* LAPORAN */}

        <NavLink

          to="/laporan"

          style={menuStyle}

        >

          <FaFileAlt />

          {!collapsed && "Laporan"}

        </NavLink>





        {/* PROFIL */}

        <NavLink

          to="/profile"

          style={menuStyle}

        >

          <FaUser />

          {!collapsed && "Profil"}

        </NavLink>





        {/* JARAK KE LOGOUT */}

        <div

          style={{

            marginTop:"auto"

          }}

        ></div>





        {/* LOGOUT */}

        <button

          onClick={handleLogout}

          style={{

            backgroundColor:"#dc2626",

            color:"white",

            border:"none",

            padding:"12px",

            borderRadius:"10px",

            cursor:"pointer",

            fontSize:"16px",

            width:"100%",

            display:"flex",

            alignItems:"center",

            gap:"12px",

          }}

        >

          <FaSignOutAlt />

          {!collapsed && "Logout"}


        </button>



      </div>



    </div>


  );

}


export default Sidebar;