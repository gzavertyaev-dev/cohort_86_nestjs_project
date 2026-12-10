import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { ROLE } from '../enums/role.enum.js';
import { UserSaveDto } from './requests/users.save-dto.js';
import { UserDto } from './responses/users.dto.js';
import { User } from '../users.entity.js';

@Injectable()
export class UsersMapper {
  // Клиент будет делать запрос на создание пользователся с таким обьектом entity
  async mapDtoToEntity(userSaveDto: UserSaveDto): Promise<User> {
    const entity: User = new User();

    entity.email = userSaveDto.email;
    entity.password = await bcrypt.hash(userSaveDto.password, 10); // "password" => "hash code"
    entity.name = userSaveDto.name;
    entity.role = ROLE.CLIENT;
    entity.active = true;

    return entity;
  }

  // Сервер будет отвечать на клиент с таким dto обьектом
  mapEntityToDto(entity: User): UserDto {
    if (!entity) {
      return new UserDto();
    }

    const dto: UserDto = new UserDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.email = entity.email;
    dto.role = entity.role;

    return dto;
  }

  mapEntityListToDtoList(entityList: User[]): UserDto[] {
    return entityList.map((userObj: User) => this.mapEntityToDto(userObj));
  }
}
