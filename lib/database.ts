import mongoose from "mongoose";

const MONGODB_URI = "mongodb+srv://mahmud2003:mahmud2003@exploredb.qjnhrwi.mongodb.net/";

async function connectDB() {
    await mongoose.connect(MONGODB_URI);
    
}

export default connectDB;
 