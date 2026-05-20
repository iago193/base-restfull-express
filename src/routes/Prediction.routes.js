import { Router } from 'express';
import { PredictionController } from '../controllers/Prediction.controller.js';

class PredictionRouter {
  constructor() {
    this.router = Router();
    this.prediction = new PredictionController();
    this.routes();
  }

  routes() {
    this.router.post('/', this.prediction.makePrediction);
  }
}

export default new PredictionRouter().router;
