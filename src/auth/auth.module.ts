import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { User,UserSchema } from './user.schema';

@Module({
  imports: [
    // Register User schema
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),

    // Passport with JWT as default strategy
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // JwtModule — configures how tokens are signed and verified
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'fallback_secret',
      signOptions: {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy, // must be in providers so NestJS registers the strategy
  ],
  exports: [
    JwtStrategy,
    PassportModule, // export so other modules can use AuthGuard('jwt')
  ],
})
export class AuthModule {}