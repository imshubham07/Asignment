import { User } from '@prisma/client';
import { RegisterInput, LoginInput } from '../validations/schemas';
export declare class AuthService {
    register(data: RegisterInput): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>;
    login(data: LoginInput): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>;
    getProfile(userId: string): Promise<Omit<User, 'password'>>;
}
//# sourceMappingURL=authService.d.ts.map