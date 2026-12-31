import { IsEmail, IsNotEmpty, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Enter your full name.' })
  name = '';

  @IsEmail({}, { message: 'Enter a valid email address.' })
  email = '';

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: 'Use at least one letter and one number.',
  })
  @MinLength(8, { message: 'Use at least 8 characters.' })
  @MaxLength(20, { message: 'Use no more than 20 characters.' })
  password = '';
}
