import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Layout({ children }) {
  const [showSidebar, setShowSidebar] = useState(true);
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex" }}>
      {showSidebar && <Sidebar />}

      <div
        style={{
          flex: 1,
          backgroundColor: "#f0fdf4",
          minHeight: "100vh",
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: "white",
            padding: "15px 25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <div
            onClick={() => setShowSidebar(!showSidebar)}
            style={{
              fontSize: "24px",
              cursor: "pointer",
              color: "#14532d",
            }}
          >
            ☰
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <div
              style={{
                fontSize: "22px",
                cursor: "pointer",
              }}
            >
              🔔
            </div>

            <div
              onClick={() => navigate("/profile")}
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                backgroundColor: "#22c55e",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              UA
            </div>
          </div>
        </div>

        {/* Isi halaman */}
        <div
          style={{
            padding: "30px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;