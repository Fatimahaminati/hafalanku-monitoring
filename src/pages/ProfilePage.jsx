import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

function ProfilePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
  const yakin = window.confirm(
    "Apakah Anda yakin ingin logout?"
  );

  if (yakin) {
    navigate("/login");
  }
};

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          backgroundColor: "#f0fdf4",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            color: "#14532d",
          }}
        >
          Pengaturan Akun
        </h1>

        <div
          style={{
            marginTop: "20px",
            backgroundColor: "white",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Profil Ustadz Andi</h3>

          <p>Nama : Ustadz Andi</p>
          <p>Email : ustadz@gmail.com</p>
          <p>Role : Pengajar Tahfidz</p>

          <button
            style={{
              marginTop: "15px",
              padding: "10px 20px",
              backgroundColor: "#dc2626",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;