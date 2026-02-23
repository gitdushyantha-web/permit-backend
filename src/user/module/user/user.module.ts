import { Module } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { UserController } from 'src/user/controller/user/user.controller';

@Module({
    imports: [JwtModule.register({
          secret: 'TestKeycandValueRRRRRRRRR',
          signOptions: {expiresIn: '60m'}
        })
    ],
    controllers: [UserController],
    providers: [],
    exports: [JwtModule, UserModule]

})
export class UserModule {}
