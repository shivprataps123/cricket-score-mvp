import express from "express";
import cors from "cors";

import matchRoutes from "./routes/matchRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message: "Cricket Scores API Running",
  });
});

app.use("/matches", matchRoutes);

export default app;