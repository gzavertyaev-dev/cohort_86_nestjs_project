import {
  ValidatorConstraintInterface,
  ValidatorConstraint,
  ValidationArguments,
} from 'class-validator';
import { INSURANCE_TYPES } from '../enums/insurance.enum.js';
import { PoliciesSaveDto } from '../dto/index.js';

@ValidatorConstraint({
  name: 'isValidCoverage',
})
export class CoverageValidation implements ValidatorConstraintInterface {
  validate(coverage: number, args: ValidationArguments): boolean {
    const dto: PoliciesSaveDto = args.object as PoliciesSaveDto;

    if (dto.type === INSURANCE_TYPES.LIABILITY) {
      return coverage >= 1000;
    }

    if (dto.type === INSURANCE_TYPES.CASCO) {
      return coverage >= 1500;
    }

    return false;
  }
}
