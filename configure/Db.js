const mongoose=require("mongoose")

const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.mongoDb_url)
        console.log("mongoDB connected successfuly");
        
    } catch (error) {
        console.log(error.message);
         process.exit(1)
    }
}

module.exports=connectDb