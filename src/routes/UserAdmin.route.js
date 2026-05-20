import { Router } from 'express';
import { AdminUserController } from '../controllers/AdminUser.controller.js';

class UserAdminRoute {
  constructor() {
    this.router = Router();
    this.userAdmin = new AdminUserController();
    this.routes();
  }

  routes() {
    this.router.post('/', this.userAdmin.create);
  }
}

export default new UserAdminRoute().router;
