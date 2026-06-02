import mongoose from 'mongoose';

type ConnecetionObject = {
    isConnectd?: number
}

const connection: ConnecetionObject = {}

async function dbConnect(): Promise<void> {
    if (connection.isConnectd) {
        console.log("Already connected to database");
        return;
    }

    try {
       const db = await mongoose.connect(process.env.MONGODB_URI || '', {});
       connection.isConnectd = db.connections[0].readyState;

       console.log("DB connected successfully");

    } catch(error) {
        console.error("Database connection failed", error);

        process.exit(1);
    }
} 

export default dbConnect;
