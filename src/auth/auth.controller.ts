import { Controller, Body, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  
  constructor(private readonly authService: AuthService) {}



  @Post('login')
  async login(@Body() body: any) {
    const { email, password } = body;
    return await this.authService.login(email, password);
  }

  @Post('register')
async register(@Body() createUserDto: any) {
  return this.authService.register(createUserDto);
}

  @Post('profile')
async profile(@Body('email') email: string) { 
  return this.authService.getProfileByEmail(email);
}

}