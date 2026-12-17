import { z } from 'zod';

export const registerSchema = z.strictObject({
  displayName: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập tên hiển thị.')
    .max(100, 'Tên hiển thị tối đa 100 ký tự.'),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(255, 'Email tối đa 255 ký tự.')
    .pipe(z.email('Email không đúng định dạng.')),

  password: z
    .string()
    .min(15, 'Mật khẩu phải có ít nhất 15 ký tự.')
    .max(128, 'Mật khẩu tối đa 128 ký tự.'),
});

export type RegisterDto = z.infer<typeof registerSchema>;
