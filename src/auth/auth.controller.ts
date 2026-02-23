import { Body, Controller, Post } from '@nestjs/common';
import { AuthDto } from './AuthDto';

@Controller('auth')
export class AuthController {
    @Post('register')
    registerUser(@Body() userData: AuthDto) {
        return {
            Email: `${userData.email}`
        }
    }
}
