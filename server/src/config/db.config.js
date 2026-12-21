import mongoose from 'mongoose';
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in your .env file');
    }

    // Mongoose 9.x handles connection options automatically
    const conn = await mongoose.connect(mongoURI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
  console.error("FULL ERROR:");
  console.dir(error, { depth: null });

  if (error.cause) {
    console.log("CAUSE:");
    console.dir(error.cause, { depth: null });
  }

  process.exit(1);
}
};

export default connectDB;
