import { Min, Validate } from 'class-validator';
import { Type } from 'class-transformer';

import { CoverageValidation } from '../../validation/coverage.validation.js';
import { DatesValidation } from '../../validation/dates.validation.js';
import { INSURANCE_TYPES } from '../../enums/insurance.enum.js';

// Создание страховки в DB
export class PoliciesSaveDto {
  type: INSURANCE_TYPES;
  @Min(1)
  holderId: number;
  @Min(1)
  agentId: number;
  @Validate(CoverageValidation, {
    message:
      'Coverage should be equal or greater than 1000 for Liability insurance and equal or greater than 1500 for Casco insurance',
  })
  coverage: number;
  @Validate(DatesValidation, {
    message:
      'Issue date should not be later than the current date. Max insurance period is 5 years. Expiration date should not be earlier then the issue date',
  })
  @Type((): DateConstructor => Date)
  issuedAt: Date;
  @Type((): DateConstructor => Date)
  expiresAt: Date;
}
