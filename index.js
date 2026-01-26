const express=require("express");
const ejs=require("ejs");
const path=require("path");
const app=express();
const PORT=8001;
const urlRoutes=require("./routes/url.js");
const {connectMongoDB}=require("./connections.js");
const URL=require("./models/url.js");
const staticRoute=require("./routes/staticRouter.js");

connectMongoDB("mongodb://127.0.0.1:27017/short-url").then(()=>console.log('MongoDB Connected !'));

app.set("view engine","ejs");
app.set("views",path.resolve("./Views"));

app.use(express.json());              // ✅ parse JSON bodies
app.use(express.urlencoded({ extended: false })); // ✅ parse form data

app.use("/",staticRoute);
app.use("/url",urlRoutes);

app.listen(PORT,()=>console.log(`Server Started at PORT : ${PORT}`))