import mongoose from "mongoose";

// Print the queries during development only
mongoose.set("debug", process.env.NODE_ENV !== "production");

// All the values come from environment variables:
// the .env file on my computer, the App Service settings on Azure.
export async function connectDB() {
  const { MONGODB_URI, MONGODB_USERNAME, MONGODB_PASSWORD, MONGODB_DB_NAME } =
    process.env;

  const options = { dbName: MONGODB_DB_NAME || "todo-app" };

  // A local database usually has no user
  if (MONGODB_USERNAME) {
    options.auth = { username: MONGODB_USERNAME, password: MONGODB_PASSWORD };
  }

  await mongoose.connect(MONGODB_URI, options);
  console.log("Mongodb Connected !");
}
