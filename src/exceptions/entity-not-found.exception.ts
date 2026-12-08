import { HttpException } from '@nestjs/common';

export class EntityNotFoundException extends HttpException {
  constructor(entityTitle: string, id?: number) {
    if (id) {
      super(`${entityTitle} with id ${id} not found`, 404);
    } else {
      super(`There is no a single ${entityTitle} in the db`, 404);
    }
  }
}
