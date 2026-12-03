import { HttpException } from '@nestjs/common';

export class EntitySaveException extends HttpException {
  constructor(entityTitle: string, fieldTitle: string) {
    super(`${entityTitle} save error: ${fieldTitle} already exists`, 400);
  }
}
