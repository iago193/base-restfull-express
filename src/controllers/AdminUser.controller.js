import AdminUserService from '../service/AdminUser.service.js';

export class AdminUserController {
  constructor() {
    this.userService = AdminUserService;
  }
  async create(req, res, next) {
    try {
      const user = req.body;
      const response = await this.userService.createUser(user);

      return res.json({
        data: {
          success: true,
          message: response,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}
