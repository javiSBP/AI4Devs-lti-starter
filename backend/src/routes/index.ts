import { Router } from "express";
import IndexController from "../controllers/index.js";

const router = Router();
const indexController = new IndexController();

export const setRoutes = () => {
  router.get("/", indexController.getIndex);
  // Add more routes here as needed
  return router;
};
