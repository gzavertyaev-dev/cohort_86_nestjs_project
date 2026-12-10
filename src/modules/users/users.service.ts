// Service - файл, в котором мы изолируем бизнес логику нашего модуля
import { Injectable } from '@nestjs/common';

import { UserRepository } from './users.repository.js';
import { User } from './users.entity.js';
import { ROLE } from './enums/role.enum.js';
import { UserDto } from './dto/responses/users.dto.js';
import { UserSaveDto } from './dto/requests/users.save-dto.js';
import { UserUpdateDto } from './dto/requests/user.update-dto.js';
import { UsersMapper } from './dto/users.mapper.js';
import {
  EntityNotFoundException,
  EntitySaveException,
  EntityUpdateException,
} from '../../exceptions/index.js';

@Injectable()
class UsersService {
  constructor(
    private readonly repository: UserRepository,
    private readonly mapper: UsersMapper,
  ) {}

  async createUser(userSaveDto: UserSaveDto): Promise<UserDto> {
    // Проверяем существует ли пользователь с таким email в нашей DB
    // Если существует, вызвваем ошибку, иначе создаем пользователя
    const isUserEmailExistsInDB: boolean =
      await this.repository.checkIsEmailExists(userSaveDto.email);
    if (isUserEmailExistsInDB) {
      throw new EntitySaveException('User', 'email');
    }

    const entity: User = await this.mapper.mapDtoToEntity(userSaveDto);

    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.repository.findByEmail(email);
  }

  async getAllActiveUsers(): Promise<UserDto[]> {
    const users: User[] = await this.repository.findAllActive();

    if (users.length === 0) {
      throw new EntityNotFoundException('User');
    }

    return this.mapper.mapEntityListToDtoList(users);
  }

  async getActiveEntityById(id: number): Promise<User> {
    const user = await this.repository.findById(id);

    if (!user || !user.active) {
      throw new EntityNotFoundException('User', id);
    }

    return user;
  }

  async getActiveUserById(id: number): Promise<UserDto> {
    const user: User = await this.getActiveEntityById(id);

    return this.mapper.mapEntityToDto(user);
  }

  async updateUser(id: number, updateDto: UserUpdateDto): Promise<void> {
    const foundedUser: User | null = await this.repository.findById(id);

    if (foundedUser) {
      foundedUser.name = updateDto.newName;
      await this.repository.save(foundedUser);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }

  // На самом деле мы из БД пользователя не удаляем насовсем, мы просто меняем его статус active на false
  async deleteUserById(id: number): Promise<void> {
    const userForDelete: User | null = await this.repository.findById(id);

    if (userForDelete) {
      userForDelete.active = false;
      await this.repository.save(userForDelete);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }

  async restoreUserById(id: number): Promise<void> {
    const userForRestore: User | null = await this.repository.findById(id);

    if (userForRestore && !userForRestore.active) {
      userForRestore.active = true;
      await this.repository.save(userForRestore);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }

  async setRole(id: number, role: ROLE): Promise<void> {
    const user: User | null = await this.repository.findById(id);

    if (user) {
      if (user.role === role) {
        throw new EntityUpdateException(
          `User with id ${id} already has a role ${role}`,
        );
      }

      user.role = role;
      await this.repository.save(user);
    } else {
      throw new EntityNotFoundException('User', id);
    }
  }
}

export { UsersService };
