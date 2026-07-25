import { Router } from "express";
import { matches } from "../data/matches";

const router = Router();

router.get("/", (req, res) => {
  const status = req.query.status as string;

  if (status) {
    return res.json(
      matches.filter((match) => match.status === status)
    );
  }

  res.json(matches);
});

router.get("/:id", (req, res) => {
  const match = matches.find(
    (m) => m.id === req.params.id
  );

  if (!match) {
    return res.status(404).json({
      message: "Match not found",
    });
  }

  res.json(match);
});

router.get("/:id/commentary", (req, res) => {
  const match = matches.find(
    (m) => m.id === req.params.id
  );

  if (!match) {
    return res.status(404).json({
      message: "Match not found",
    });
  }

  res.json(match.commentary);
});

export default router;