const mongoose = require("mongoose");

const connectDb = async () => {
    try{
        console.log("Mongo URL:", process.env.MONGO_URL);
        await mongoose.connect(process.env.MONGO_URL);
    console.log("databse is connected");
    }catch(error){
                console.log(error);
    }
}

module.exports = connectDb;