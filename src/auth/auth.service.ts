import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from "bcryptjs";
import { User,UserDocument } from './user.schema';
import { SignupDto,SigninDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,  // provided by JwtModule
  ) {}

  async signup(signupDto: SignupDto): Promise<{ access_token: string; user: object }> {
    const { name, email, password } = signupDto;

    // Check if email already exists
    const existingUser = await this.userModel.findOne({ email }).exec();
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hash password — NEVER store plain text passwords
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save new user
    const user = new this.userModel({
      name,
      email,
      password: hashedPassword,
    });
    await user.save();

    // Generate JWT
    const token = this.generateToken(user);

    return {
      access_token: token,
      user: { id: user._id, name: user.name, email: user.email },
    };
  }

  async signin(signinDto: SigninDto): Promise<{ access_token: string; user: object }> {
    const { email, password } = signinDto;

    // Find user by email
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) {
      // Intentionally vague — don't reveal whether email exists
      throw new UnauthorizedException('Invalid credentials');
    }

    // Compare hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.generateToken(user);

    return {
      access_token: token,
      user: { id: user._id, name: user.name, email: user.email },
    };
  }

  // Private helper — creates and signs the JWT
  private generateToken(user: UserDocument): string {
    const payload = {
      sub: user._id.toString(), // 'sub' is standard JWT claim for subject/userId
      email: user.email,
    };

    return this.jwtService.sign(payload);
  }
}