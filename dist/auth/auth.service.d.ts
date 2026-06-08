import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { UserDocument } from './user.schema';
import { SignupDto, SigninDto } from './auth.dto';
export declare class AuthService {
    private userModel;
    private jwtService;
    constructor(userModel: Model<UserDocument>, jwtService: JwtService);
    signup(signupDto: SignupDto): Promise<{
        access_token: string;
        user: object;
    }>;
    signin(signinDto: SigninDto): Promise<{
        access_token: string;
        user: object;
    }>;
    private generateToken;
}
