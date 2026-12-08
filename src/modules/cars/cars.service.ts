import { Injectable } from '@nestjs/common';

import { CarsRepository } from './cars.repository.js';
import { Car } from './cars.entity.js';
import { User } from '../users/users.entity.js';
import { UsersService } from './../users/users.service.js';
import { CarsMapper } from './dto/cars.mappers.js';
import { CarsDto } from './dto/responses/cars.dto.js';
import { CarsSaveDto } from './dto/requests/cars.save-dto.js';
import { CarsUpdateDto } from './dto/requests/cars.update-dto.js';
import {
  EntitySaveException,
  EntityNotFoundException,
  EntityUpdateException,
} from '../../exceptions/index.js';

@Injectable()
class CarsService {
  constructor(
    private readonly repository: CarsRepository,
    private readonly usersService: UsersService,
    private readonly mapper: CarsMapper,
  ) {}

  async createCar(saveDto: CarsSaveDto): Promise<CarsDto> {
    const isVinExistsInDB: boolean = await this.repository.checkIsVinExists(
      saveDto.vin,
    );

    if (isVinExistsInDB) {
      throw new EntitySaveException('Car', 'VIN');
    }

    const entity: Car = this.mapper.mapDtoToEntity(saveDto);
    entity.active = true;
    await this.repository.save(entity);

    return this.mapper.mapEntityToDto(entity);
  }

  async getAllActiveCars(): Promise<CarsDto[]> {
    const cars: Car[] = await this.repository.findAllActive();

    if (cars.length === 0) {
      throw new EntityNotFoundException('Car');
    }

    return this.mapper.mapEntityListToDtoList(cars);
  }

  async getActiveEntityById(id: number): Promise<Car> {
    const car: Car | null = await this.repository.findById(id);

    if (!car || !car.active) {
      throw new EntityNotFoundException('Car', id);
    }

    return car;
  }

  async getActiveCarById(id: number): Promise<CarsDto> {
    const car: Car = await this.getActiveEntityById(id);

    return this.mapper.mapEntityToDto(car);
  }

  async updateCar(id: number, carUpdateDto: CarsUpdateDto): Promise<void> {
    const foundedCar: Car | null = await this.repository.findById(id);

    if (foundedCar) {
      foundedCar.color = carUpdateDto.newColor;
      await this.repository.save(foundedCar);
    } else {
      throw new EntityNotFoundException('Car', id);
    }
  }

  async deleteById(id: number): Promise<void> {
    const car: Car | null = await this.repository.findById(id);

    if (car) {
      car.active = false;
      await this.repository.save(car);
    } else {
      throw new EntityNotFoundException('Car', id);
    }
  }

  async restoreById(id: number): Promise<void> {
    const car: Car | null = await this.repository.findById(id);

    if (car && !car.active) {
      car.active = true;
      await this.repository.save(car);
    } else {
      throw new EntityNotFoundException('Car', id);
    }
  }

  async setActiveOwnerToActiveCar(
    carId: number,
    ownerId: number,
  ): Promise<void> {
    const car: Car = await this.getActiveEntityById(carId);
    const owner: User = await this.usersService.getActiveEntityById(ownerId);

    if (car.owner.id && owner.id) {
      throw new EntityUpdateException(`This user is already owner of that car`);
    }

    car.owner = owner;
    await this.repository.save(car);
  }
}

export default CarsService;
