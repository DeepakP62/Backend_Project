const express = require("express");
const path = require("path");
const connectDB = require("./config/db.js");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const app = express();
const port = 3000;
//method override
app.use(methodOverride("_method"));
// set views folder to ejs
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
// set static file path
app.use(express.static(path.join(__dirname,"public")))
app.use(express.static("public"));
//parse the post request data 
app.use(express.urlencoded({extended:true}));
app.use(express.json());
//ejs mate
app.engine("ejs",ejsMate);
//connect to DATABASES
connectDB();
//home route
app.get("/listings",async (req,res)=>{
    const allListings = await Listing.find();
    res.render("./listings/index.ejs",{allListings});
})

// new route
app.get("/listings/new",(req,res)=>{
    res.render("./listings/new.ejs");
})

//show route
app.get("/listings/:id",async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("./listings/show.ejs",{listing});
})

//create route
app.post("/listings",async (req,res,next)=>{
    try {
        let newlist = new Listing(req.body.listing);
        await newlist.save();
        res.redirect("/listings");
    }catch(err){
        next(err);
    }
})
// edit route
app.get("/listings/:id/edit",async (req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    res.render("./listings/edit.ejs",{listing});
})

//put route
app.put("/listings/:id",async (req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
})

app.delete("/listings/:id",async (req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})
// for all incoming requests
app.use((req,res)=>{
    res.send("error 404 page not found ");
})
// app.use((err,req,res,next)=>{
//     console.log("something want wrong");
// })
//connect to local host server
app.listen(port,()=>{
    console.log(`app is listing on port ${port}`);
})