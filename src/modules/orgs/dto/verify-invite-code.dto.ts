import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class VerifyInviteCodeDto {
  @ApiProperty({
    description: 'The invite code to verify the organization',
    example: 'DEMO1234'
  })
  @IsString()
  @IsNotEmpty()
  inviteCode: string;
}
