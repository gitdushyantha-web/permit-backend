import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserDTO } from 'src/DTO/user.dto';

@Controller('user')
export class UserController {

    constructor(private readonly jwtService: JwtService) {

    }

    @Post('login')
    async login(@Body() user: UserDTO) {
        if(user.username === 'admin' && user.password === 'password') {

            process.env.JWT_SECRET = 'TestKeycandValueRRRRRRRRR';

            const payload = { sub: 1, username: user.username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };

        } else {
            throw new NotFoundException('User not found');
        }
    }
}
