const express = require("express");
const cors = require("cors");

const db = require("./database");
const santriRoute = require("./routes/santri");
const dashboardRoute = require("./routes/dashboard");
const hafalanRoute = require("./routes/hafalan");
const monitoringRoute = require("./routes/monitoring");
const loginRoute = require("./routes/login");
const laporanRoute = require("./routes/laporan");


const app = express();


app.use(cors());
app.use(express.json());
app.use("/santri", santriRoute);
app.use("/hafalan", hafalanRoute);
app.use("/dashboard", dashboardRoute);
app.use("/monitoring", monitoringRoute);
app.use("/login", loginRoute);
app.use("/laporan", laporanRoute);



app.get("/", (req,res)=>{

    res.send("Backend Monitoring Hafalan berjalan");

});



app.listen(5000,()=>{

    console.log("Server berjalan di port 5000");

});