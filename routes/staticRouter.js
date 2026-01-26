const express=require("express");
const router=express.Router();
const URL=require("../models/url.js");
router.get("/",async (req,res)=>{
    const Allurl=await URL.find({});
    return res.render('home',{
        urls:Allurl,
    });
})

module.exports=router;