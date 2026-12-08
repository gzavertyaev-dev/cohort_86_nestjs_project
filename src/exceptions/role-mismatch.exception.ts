import { HttpException } from '@nestjs/common';
import { ROLE } from '../modules/users/enums/role.enum.js';

export class RoleMismatchException extends HttpException {
  constructor(id: number, role: ROLE) {
    super(`User with id ${id} is not ${role}`, 400);
  }
}
