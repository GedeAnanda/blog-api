import express from "express";
import dotenv from "dotenv";
import swaggerui from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import authroutes from "../src/routes/authRoutes";
import { connectDB } from "./config/database";
import blogroutes from "./routes/blogRoutes";
import morgan from "morgan";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
const port = 3000;

app.use("/docs", swaggerui.serve, swaggerui.setup(swaggerSpec));

app.use("/api/auth", authroutes);
app.use("/api/blogs", blogroutes);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

connectDB().catch((err) => {
  console.log(err);
});
