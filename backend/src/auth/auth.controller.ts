import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { Throttle, minutes } from '@nestjs/throttler';
import { AuthService } from './auth.service.js';
import { registerSchema, type RegisterDto } from './dto/register.dto.js';

@Controller('auth')
class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    @Throttle({ default: { limit: 5, ttl: minutes(1) } })
    register(@Body({ schema: registerSchema }) dto: RegisterDto) {
        return this.authService.register(dto);
    }
}

export { AuthController };
