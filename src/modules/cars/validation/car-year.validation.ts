import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({
  name: 'isValidCarYear',
})
export class CarYearValidation implements ValidatorConstraintInterface {
  validate(year: number): boolean {
    return year >= 1990 && year <= new Date().getFullYear();
  }
}
