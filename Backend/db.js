const mongoose = require('mongoose');

const mongoURI = "mongodb://127.0.0.1:27017/inotebook"; 
// "inotebook" database ka naam hai (tum change bhi kar sakti ho)

const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ Connected to Mongo Successfully");
    } catch (error) {
        console.error("❌ Mongo Connection Failed:", error);
    }
}

module.exports = connectToMongo;