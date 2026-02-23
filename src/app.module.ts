import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { ProductsModule } from './products/products.module';
import { AuthController } from './auth/auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductLine } from './entities/ProductLine';
import { ProductlineController } from './productline/controller/productline/productline.controller';
import { ProductlineModule } from './productline/module/productline/productline.module';
import { ProductlineService } from './productline/service/productline/productline.service';
import { UserController } from './user/controller/user/user.controller';
import { UserModule } from './user/module/user/user.module';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthMiddleware } from './middleware/auth/auth.middleware';
import { Permit } from './entities/Permit';
import { PermitsController } from './permits/controller/permits/permits.controller';
import { PermitsModule } from './permits/module/permits/permits.module';
import { PermitsService } from './permits/service/permits/permits.service';

@Module({
  imports: [ProductsModule,
    TypeOrmModule.forRoot(
            {
                type: 'postgres',
                host: 'localhost',
                port: 5432,
                username: 'postgres',
                password: 'root',
                database: 'library',
                entities: [ProductLine, Permit],
                synchronize: true
            }
        ),
    JwtModule.register({
      secret: 'TestKeycandValueRRRRRRRRR',
      signOptions: {expiresIn: '60m'}
    }),    
    ProductlineModule,
    UserModule,
    PermitsModule
  ],
  controllers: [AppController, ProductsController, AuthController, UserController],
  providers: [AppService, ProductsService],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('productline');
  }
}
