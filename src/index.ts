import express, { Request, Response } from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import colors from "colors";
import router from "./routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

colors.enable();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/", router);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
    path: req.path,
  });
});

app.listen(PORT, () => {
  console.log(colors.green(`✓ Server running on port ${PORT}`));
  console.log(colors.cyan(`✓ Environment: ${process.env.NODE_ENV || "development"}`));
  console.log(colors.yellow(`✓ Available endpoints:`));
  console.log(colors.yellow(`  - http://localhost:${PORT}/`));
  console.log(colors.yellow(`  - http://localhost:${PORT}/health`));
  console.log(colors.yellow(`  - http://localhost:${PORT}/time`));
  console.log(colors.yellow(`  - http://localhost:${PORT}/status`));
  console.log(colors.yellow(`  - http://localhost:${PORT}/ping`));
});
