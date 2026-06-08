import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto,SigninDto } from './auth.dto';
 
@Controller('auth') // base route → /api/auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}
 
  // POST /api/auth/signup
  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }
 
  // POST /api/auth/signin
  @Post('signin')
  @HttpCode(HttpStatus.OK)
  signin(@Body() signinDto: SigninDto) {
    return this.authService.signin(signinDto);
  }
}
 