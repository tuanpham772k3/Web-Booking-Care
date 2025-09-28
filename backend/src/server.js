import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import apiRoutes from "./routes/web";
import connectDB from "./config/connectDB";
import cors from "cors";

require("dotenv").config();

let app = express();

app.use(cors({ credentials: true, origin: true }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use("/", apiRoutes);

viewEngine(app);

connectDB();
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Backend nodejs is running on port ${port}`);
});
