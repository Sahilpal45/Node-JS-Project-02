const express=require("express");

const app=express();
const PORT=8001;
const urlRoutes=require("./routes/url.js");
const {connectMongoDB}=require("./connections.js");

connectMongoDB("mongodb://127.0.0.1:27017/short-url").then(()=>console.log('MongoDB Connected !'));

app.use(express.json());              // ✅ parse JSON bodies
app.use(express.urlencoded({ extended: true })); // ✅ parse form data

app.use("/",urlRoutes);

app.listen(PORT,()=>console.log(`Server Started at PORT : ${PORT}`))