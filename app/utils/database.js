import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://dbuser7:test1234@cluster0.cqtiliv.mongodb.net/next-market?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log("Success: Connected to MongoDB");
  } catch (e) {
    console.log("Failed: UnConnected to MongoDB");
    console.error(e);
  }
};

export default connectDB;