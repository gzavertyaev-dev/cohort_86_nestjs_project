import { IsEmail, Length, Matches, NotContains } from 'class-validator';

export class UserSaveDto {
  @IsEmail()
  email: string;
  @Length(8, 20)
  @NotContains(' ', { message: 'Password should not contain spaces' })
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/, {
    message:
      'Password should contain at least one digit, one capital letter and one small letter',
  })
  password: string;
  @Length(2, 30)
  @Matches(/^[A-Za-z\-' ]+$/, {
    message:
      'Name should contain only capital and small letters, spaces, dashes and apostrophes',
  })
  name: string;
}
