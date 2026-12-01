import { Matches, Length, Validate } from 'class-validator';

export class CarsSaveDto {
  brand: string;
  model: string;
  year: number;
  vin: string;
  color: string;
}
