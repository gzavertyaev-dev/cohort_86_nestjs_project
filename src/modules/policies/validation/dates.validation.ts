import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { PoliciesSaveDto } from '../dto/index.js';

@ValidatorConstraint({
  name: 'isValidDates',
})
export class DatesValidation implements ValidatorConstraintInterface {
  validate(issuedAt: Date, args: ValidationArguments): boolean {
    const dto: PoliciesSaveDto = args.object as PoliciesSaveDto;

    if (!issuedAt || issuedAt.getTime() > Date.now()) {
      return false;
    }

    const expiresAt: Date = dto.expiresAt;

    if (!expiresAt || expiresAt.getFullYear() - new Date().getFullYear() > 5) {
      return false;
    }

    return expiresAt.getTime() > issuedAt.getTime();
  }
}
