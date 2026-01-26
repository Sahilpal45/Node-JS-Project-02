const shortid=require("shortid");

const URL=require("../models/url.js");

async function handleGenerateShortURL(req,res){
    const shortID = shortid.generate();
    const body=req.body;
    if(!body.url){
        return res.status(400).json({error:'URL is required'});
    }
    await URL.create({
        shortId:shortID,
        redirectURL:body.url,
        visitHistory:[],
    });
    return res.render("home",{
        id:shortID,
    })
    // return res.json({id:shortID});
}

async function handleRedirectURL(req,res){
    const shortid=req.params.shortId;
    const entry=await URL.findOneAndUpdate(
        { shortId: shortid },
        {
            $push:{
                visitHistory:{
                    timestamp:Date.now(),
                }
            }
        },
        {new:true},
    );
    if (!entry) {
        return res.status(404).json({ error: "Short URL not found" });
    }
    res.redirect(entry.redirectURL);
}

async function handleAnalytics(req,res){
    const shortid=req.params.shortId;
    const result=await URL.findOne({shortId:shortid});
    return res.json({Total_clicks:result.visitHistory.length,Analytics:result.visitHistory});
}

module.exports={
    handleGenerateShortURL,
    handleRedirectURL,
    handleAnalytics,
}