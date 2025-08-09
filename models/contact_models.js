const mongoose=require("mongoose")
//  Schema method for define any scheema means structure 
const contactscheema=mongoose.Schema({
    first_name:{
        type:String
    },
    last_name:{
        type:String
    },
    email:{
        type:String
    },
    phone:{
        type:String

    },
    address:{
        type:String
    }
})//3
//model method use for any collection creation with schema
const contact=mongoose.model("contacts",contactscheema)// 4 collection create 
module.exports=contact // now this js export method use for export collection 
                       // and import in index.js file