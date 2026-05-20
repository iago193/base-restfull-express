import prisma from '../database/prisma.js';

class AdminUser {
  static async createUser(body) {
    const res = await prisma.adminUser.crete({
      data: body,
    });

    return res;
  }
}

export default new AdminUser();
