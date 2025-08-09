const express =require("express")
const app=express()
const port=3000;

const mongoose=require("mongoose") 
const Contact=require('./models/contact_models') 


mongoose.connect('mongodb://127.0.0.1:27017/contacts-crud')
.then(() =>console.log("Database Connected."))
///////////////////////////////////////////////////////////////////

//middleware
app.set('view engine','ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))

/////////////////////////////////////////////////////////////////////////////////


app.get('/',async(req,res)=>{
    const contacts=await Contact.find()
   
 res.render('home',{contacts})
})

//////////////////////////////////////////////////////////////////////////////////////////
app.get('/show-contact/:id',async(req,res)=>{
    
    const contact=await Contact.findById(req.params.id) //second way
    res.render('show-contact',{contact})
})// show single contact

////////////////////////////////////////////////////////////////////////////////////
app.get('/add-contact',(req,res)=>{res.render('add-contact')}) //open new contact form

////////////////////////////////////////////////////////////////////////////////
app.post('/add-contact',async(req,res)=>{
   
    await Contact.create(req.body)
 
    res.redirect("/") 
}) 

/////////////////////////////////////////////////////////////////////////////////////////////
app.get('/update-contact/:id',async(req,res)=>{
   const contact=await Contact.findById(req.params.id) 
   res.render('update-contact',{contact})
})
////////////////////////////////////////////////////////////////////////////////////////


app.post('/update-contact/:id',async(req,res)=>{
     await Contact.findByIdAndUpdate(req.params.id,req.body)
     res.redirect("/")
    
})
/////////////////////////////////////////////////////////////////////////////////////
app.get('/delete-contact/:id',async(req,res)=>{
     await Contact.findByIdAndDelete(req.params.id)
     res.redirect("/")
})

app.listen(port,()=>{
    console.log(`server started successfully on port ${port}`)
})