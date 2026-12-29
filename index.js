import app from "./app.js";
import { connectDB } from "./config/db.js";

// Azure gives the port in process.env.PORT
const PORT = process.env.PORT || 3001;

// Stop with a clear message instead of failing on the first request
if (!process.env.MONGODB_URI || !process.env.AUTH_SECRET) {
  console.error("MONGODB_URI and AUTH_SECRET are required (see .env.example)");
  process.exit(1);
}

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`The app is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Mongodb connection error:", err.message);
    process.exit(1);
  });
