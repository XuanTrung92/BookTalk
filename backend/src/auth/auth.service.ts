import { ConflictException, Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { isUniqueConstraintViolation } from '@prisma/orm-family-sql/errors';
import { db } from '../prisma/db.js';
import type { RegisterDto } from './dto/register.dto.js';

@Injectable()
class AuthService {
    async register(dto: RegisterDto) {
        const passwordHash = await argon2.hash(dto.password);

        try {
            const user = await db.orm.public.User.select('id', 'email', 'role', 'createdAt')
                .include('profile', (p) => p.select('displayName', 'avatarUrl', 'bio'))
                .create({
                    email: dto.email,
                    passwordHash,
                    profile: (p) =>
                        p.create({
                            displayName: dto.displayName,
                        }),
                });

            return user;
        } catch (error) {
            if (isUniqueConstraintViolation(error)) {
                throw new ConflictException('Email này đã được đăng ký.');
            }
            throw error;
        }
    }
}

export { AuthService };