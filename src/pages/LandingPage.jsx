import { useNavigate } from "react-router-dom";
import heroImage from "../assets/images/hafalan-baru.png";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "white",
          padding: "18px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "45px",
              height: "45px",
              backgroundColor: "#15803d",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "white",
              fontSize: "22px",
            }}
          >
            📖
          </div>

          <div>
            <h2
              style={{
                margin: 0,
                color: "#14532d",
              }}
            >
              HafalanKu
            </h2>

            <small
              style={{
                color: "#94a3b8",
              }}
            >
              Monitoring Hafalan Santri
            </small>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            color: "#475569",
            fontWeight: "500",
          }}
        >
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            Home
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/tentang")}>
            Tentang
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/fitur")}>
            Fitur
          </span>
          <span style={{ cursor: "pointer" }} onClick={() => navigate("/testimoni")}>
            Testimoni
          </span>
        </div>

        <button
          onClick={() => navigate("/login")}
          style={{
            backgroundColor: "#15803d",
            color: "white",
            border: "none",
            padding: "12px 28px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          padding: "80px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "50px",
        }}
      >
        {/* Kiri */}
        <div style={{ maxWidth: "600px" }}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#dcfce7",
              color: "#166534",
              padding: "10px 20px",
              borderRadius: "30px",
              marginBottom: "25px",
            }}
          >
            ● Sistem Monitoring Hafalan Santri
          </div>

          <h1
            style={{
              fontSize: "56px",
              lineHeight: "1.2",
              color: "#0f172a",
            }}
          >
            Pantau Hafalan Santri
            <br />
            <span style={{ color: "#15803d" }}>
              Secara Efektif & Modern
            </span>
          </h1>

          <p
            style={{
              color: "#64748b",
              fontSize: "20px",
              lineHeight: "1.8",
              marginTop: "20px",
            }}
          >
            Kelola data hafalan, pantau perkembangan,
            dan hasilkan laporan dengan mudah dalam
            satu sistem terintegrasi.
          </p>

          <button
            onClick={() => navigate("/login")}
            style={{
              marginTop: "30px",
              backgroundColor: "#15803d",
              color: "white",
              border: "none",
              padding: "16px 35px",
              borderRadius: "14px",
              fontSize: "18px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ➜ Mulai Sekarang
          </button>
        </div>

        {/* Gambar */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
            <div
              style={{
                position: "absolute",
                width: "450px",
                height: "450px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(34,197,94,0.15) 0%, rgba(34,197,94,0) 70%)",
                zIndex: 0,
              }}
            />

          <img
            src={heroImage}
            alt="Santri Menghafal Al-Quran"
            style={{
              width: "500px",
              maxWidth: "100%",
              objectFit: "contain",
              filter: `
                  drop-shadow(0 15px 25px rgba(34,197,94,0.25))
                  drop-shadow(0 30px 60px rgba(34,197,94,0.15))
                `,
              zIndex: 1,
              position: "relative",
            }}
          />
        </div>
      </section>

      {/* Fitur */}
      <section
        style={{
          padding: "40px 60px 80px",
        }}
      >
        <h2
          style={{
            color: "#14532d",
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          Fitur Utama Sistem
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "20px",
          }}
        >
          {[
            {
              icon: "📊",
              title: "Monitoring",
              desc: "Pantau perkembangan hafalan santri",
            },
            {
              icon: "📈",
              title: "Progress",
              desc: "Lihat grafik hafalan setiap santri",
            },
            {
              icon: "📄",
              title: "Laporan",
              desc: "Cetak laporan otomatis",
            },
            {
              icon: "🖥️",
              title: "Dashboard",
              desc: "Statistik lengkap dan informatif",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ fontSize: "40px" }}>
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p style={{ color: "#64748b" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

<footer
  id="footer"
  style={{
    backgroundColor: "#14532d",
    color: "white",
    padding: "60px",
    marginTop: "60px",
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "40px",
    }}
  >
    <div>
      <h2>📖 HafalanKu</h2>

      <p
        style={{
          color: "#bbf7d0",
          maxWidth: "300px",
        }}
      >
        Platform monitoring hafalan santri berbasis web
        untuk membantu ustadz dan pengelola pondok
        memantau perkembangan hafalan secara efektif.
      </p>
    </div>

    <div>
      <h3>Menu</h3>
      <p style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        Home
      </p>
      <p style={{ cursor: "pointer" }} onClick={() => navigate("/fitur")}>
        Fitur
      </p>
      <p style={{ cursor: "pointer" }} onClick={() => navigate("/login")}>
        Login
      </p>
    </div>

    <div>
      <h3>Kontak</h3>
      <p>📧 admin@hafalanku.com</p>
      <p>📱 +62 812-3456-7890</p>
    </div>
  </div>

  <hr
    style={{
      margin: "30px 0",
      borderColor: "#166534",
    }}
  />

  <p
    style={{
      textAlign: "center",
      color: "#bbf7d0",
    }}
  >
    © 2026 HafalanKu. All Rights Reserved.
  </p>
</footer>

    </div>
  );
}

export default LandingPage;