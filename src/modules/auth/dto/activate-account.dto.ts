import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ActivateAccountDto {
  @ApiProperty({
    description: 'The invite code to activate the account',
    example: 'ACTIVE12',
  })
  @IsNotEmpty()
  @IsString()
  inviteCode: string;
}
