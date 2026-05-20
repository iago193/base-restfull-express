import express from 'express';
import prediction from './src/routes/Prediction.routes.js';
import UserAdmin from './src/routes/UserAdmin.route.js';

class App {
  constructor() {
    this.app = express();
    this.middleware();
    this.route();
  }
  middleware() {
    this.app.use(express.json());
  }
  route() {
    this.app.use('/prediction', prediction);
    this.app.use('/user', UserAdmin);
  }
}

export default new App();
