import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import CarsService from './cars.service.js';
import { CarsSaveDto } from './dto/requests/cars.save-dto.js';
import { CarsDto } from './dto/responses/cars.dto.js';
import { CarsUpdateDto } from './dto/requests/cars.update-dto.js';

// https://localhost:3000/cars
@Controller('cars')
class CarsController {
  constructor(private readonly service: CarsService) {}

  // Создание car
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createCarRequest(@Body() saveCarDto: CarsSaveDto): Promise<CarsDto> {
    return await this.service.createCar(saveCarDto);
  }

  // Получить все активные cars
  @Get()
  async getAllActiveCarsRequest(): Promise<CarsDto[]> {
    return await this.service.getAllActiveCars();
  }

  // Получить активный car по id
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getActiveCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<CarsDto | null> {
    return await this.service.getActiveCarById(id);
  }

  // Обновить уже существующую car по id
  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCarDto: CarsUpdateDto,
  ): Promise<void> {
    await this.service.updateCar(id, updateCarDto);
  }

  // Удалить car по id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.deleteById(id);
  }

  // Восстановить car по id
  @Put(':id/restore')
  @HttpCode(HttpStatus.NO_CONTENT)
  async restoreCarByIdRequest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    await this.service.restoreById(id);
  }

  // Добавть owner для active car
  @Put(':carid/set-owner/:userId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setOwnerToActiveCarRequest(
    @Param('carId', ParseIntPipe) carId: number,
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<void> {
    await this.service.setActiveOwnerToActiveCar(carId, userId);
  }
}

export default CarsController;
