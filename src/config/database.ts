import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURL = process.env.MONGODB_URI;

    if (!mongoURL) {
      throw new Error(
        "MONGODB_URI is not defined in the environment variables ",
      );
    }

    await mongoose.connect(mongoURL);

    process.on("SIGINT", async () => {
      await mongoose.connection.close();
      process.exit(0);
    });
  } catch (error) {
    throw new Error(`Failed to connect to mongoDB: ${error}`);
  }
};

export const disconnectDB = async (): Promise<void> => {
  try {
    await mongoose.connection.close();
  } catch (error) {}
};
