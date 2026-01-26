const express=require("express");
const {
    handleGenerateShortURL,
    handleRedirectURL,
    handleAnalytics
}=require("../controllers/url.js");
const router=express.Router();

router.post("/",handleGenerateShortURL);

router.get("/:shortId",handleRedirectURL);

router.get("/Analytics/:shortId",handleAnalytics);


module.exports=router;        