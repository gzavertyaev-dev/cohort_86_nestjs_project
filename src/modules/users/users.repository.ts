// Repositoty - это файл, в котором, мы изолируем работу с БД от бизнес-логики приложения
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './users.entity.js';

// @Injectable - декторатор, он указывает что класс является провайдером. Этот декоратор разрешает NestJS автоматически создавать
// экземпляр этого класса и внедрять(передавать) его в другие классы(например сервисы в контроллеры) через constructor
@Injectable()
class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  // Сохранить в пользователя в таблице БД
  async save(user: User): Promise<User> {
    return this.repository.save(user);
  }

  // Найти всех пользователей из таблицы БД, которые active: true
  async findAllActive(): Promise<User[]> {
    return this.repository.findBy({ active: true });
  }

  // Найти user по id
  async findById(id: number): Promise<User | null> {
    return this.repository.findOneBy({ id });
  }

  // Найти user по email
  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOneBy({ email });
  }

  // Удалить user по id
  async deleteById(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  // Проверяет существует ли пользователь под переданным в качестве аргумента email
  async checkIsEmailExists(email: string): Promise<boolean> {
    return this.repository.existsBy({ email });
  }
}

export { UserRepository };
