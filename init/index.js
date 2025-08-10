const mongoose=require("mongoose");
const data=require("./data.js");
const Listing=require("../models/listing.js");

//const schema=mongoose.Schema();
 
main().then((res)=>{console.log("connect to db");
    
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

}
const initDB=async()=>{
    await Listing.deleteMany({});
    data.Data=data.Data.map((obj)=>({...obj, owner:"68936b738017b775a7b12ca2",}));  
    await Listing.insertMany(data.Data);
    console.log("data was initialised");
};


initDB();
