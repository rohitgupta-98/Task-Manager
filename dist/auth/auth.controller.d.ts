import { AuthService } from './auth.service';
import { SignupDto, SigninDto } from './auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(signupDto: SignupDto): Promise<{
        access_token: string;
        user: object;
    }>;
    signin(signinDto: SigninDto): Promise<{
        access_token: string;
        user: object;
    }>;
}
