import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const dbUrl = process.env.dbUrl;
const dbName = process.env.dbName;

mongoose.connect(`${dbUrl}/${dbName}`, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("Mongoose connected successfully"))
.catch((err) => console.log("Mongoose connection error:", err));

export default mongoose;
