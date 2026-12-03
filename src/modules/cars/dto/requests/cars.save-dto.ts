import { Matches, Length, Validate } from 'class-validator';

import { CarYearValidation } from '../../validation/car-year.validation.js';

export class CarsSaveDto {
  @Length(2, 20)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Brand should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  brand: string;
  @Length(1, 20)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Model should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  model: string;
  @Validate(CarYearValidation, {
    message: 'Car year should be between 1990 and the current year',
  })
  year: number;
  @Matches(/^[A-Z\d]{17}$/, {
    message:
      'VIN code length should be exactly 17 symbols and it should contain only capital letters and digits',
  })
  vin: string;
  @Length(3, 20)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Color should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  color: string;
}
