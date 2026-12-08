import { Injectable } from '@nestjs/common';

import { PolicyRepository } from './policies.repository.js';
import { Policy } from './policies.entity.js';
import CarsService from '../cars/cars.service.js';
import { Car } from '../cars/cars.entity.js';
import { UsersService } from '../users/users.service.js';
import { PoliciesMapper, PoliciesDto, PoliciesSaveDto } from './dto/index.js';
import {
  RoleMismatchException,
  EntityNotFoundException,
  EntityUpdateException,
} from '../../exceptions/index.js';
import { ROLE } from '../users/enums/role.enum.js';

@Injectable()
class PoliciesService {
  constructor(
    private readonly repository: PolicyRepository,
    private readonly carsService: CarsService,
    private readonly usersService: UsersService,
    private readonly mapper: PoliciesMapper,
  ) {}

  async createPolicy(policySaveDto: PoliciesSaveDto): Promise<PoliciesDto> {
    const entity: Policy = this.mapper.mapDtoToEntity(policySaveDto);
    const holder = await this.usersService.getActiveEntityById(
      policySaveDto.holderId,
    );
    const agent = await this.usersService.getActiveEntityById(
      policySaveDto.agentId,
    );

    if (agent.role !== ROLE.AGENT) {
      throw new RoleMismatchException(policySaveDto.agentId, ROLE.AGENT);
    }

    entity.agent = agent;
    entity.holder = holder;
    entity.active = true;

    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity);
  }

  async getAllActivePolicies(): Promise<PoliciesDto[]> {
    const policies: Policy[] = await this.repository.findAllActive();

    if (policies.length === 0) {
      throw new EntityNotFoundException('Policy');
    }

    return this.mapper.mapEntityListToDtoList(policies);
  }

  async getActiveEntityById(id: number): Promise<Policy> {
    const policy: Policy | null = await this.repository.findById(id);

    if (!policy || !policy.active) {
      throw new EntityNotFoundException('Policy', id);
    }

    return policy;
  }

  async getActivePolicyById(id: number): Promise<PoliciesDto> {
    const policy: Policy = await this.getActiveEntityById(id);

    return this.mapper.mapEntityToDto(policy);
  }

  async deleteById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findById(id);

    if (policy) {
      policy.active = false;
      await this.repository.save(policy);
    } else {
      throw new EntityNotFoundException('Policy', id);
    }
  }

  async restoreById(id: number): Promise<void> {
    const policy: Policy | null = await this.repository.findById(id);

    if (policy && !policy.active) {
      policy.active = true;
      await this.repository.save(policy);
    } else {
      throw new EntityNotFoundException('Policy', id);
    }
  }

  async addActiveCarToActivePolicy(
    policyId: number,
    carId: number,
  ): Promise<void> {
    const policy: Policy = await this.getActiveEntityById(policyId);
    const car: Car = await this.carsService.getActiveEntityById(carId);

    const isCarAlreadyPresentsinPolicy: boolean = policy.cars.some(
      (carObj: Car): boolean => carObj.id === car.id,
    );

    if (isCarAlreadyPresentsinPolicy) {
      throw new EntityUpdateException(
        `This car is already present in the policy`,
      );
    }

    policy.cars.push(car);
    await this.repository.save(policy);
  }
}

export default PoliciesService;
