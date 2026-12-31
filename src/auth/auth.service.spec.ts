import bcrypt from 'bcryptjs';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersService } from '../users/users.service.js';

describe('AuthService', () => {
  const usersService = {
    create: vi.fn(),
    findByEmail: vi.fn(),
  };
  const authService = new AuthService(usersService as unknown as UsersService);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('normalizes registration details and uses email as the username', async () => {
    usersService.create.mockResolvedValue({ id: 'user-id' });

    await authService.register({
      name: '  Alex Doe  ',
      email: ' ALEX@example.com ',
      password: 'securePass1',
    });

    expect(usersService.create).toHaveBeenCalledWith({
      name: 'Alex Doe',
      email: 'alex@example.com',
      username: 'alex@example.com',
      password: 'securePass1',
    });
  });

  it('returns a safe user profile for valid credentials', async () => {
    const password = 'securePass1';
    const passwordHash = await bcrypt.hash(password, 1);
    usersService.findByEmail.mockResolvedValue({
      _id: 'user-id',
      name: 'Alex Doe',
      email: 'alex@example.com',
      username: 'alex@example.com',
      password: passwordHash,
      role: 'user',
      createdAt: new Date('2026-12-20T00:00:00.000Z'),
      updatedAt: new Date('2026-12-20T00:00:00.000Z'),
    });

    const result = await authService.login({
      email: 'ALEX@example.com',
      password,
    });

    expect(result).toMatchObject({
      id: 'user-id',
      name: 'Alex Doe',
      email: 'alex@example.com',
      role: 'user',
    });
    expect(result).not.toHaveProperty('password');
  });

  it('rejects unknown email addresses', async () => {
    usersService.findByEmail.mockResolvedValue(null);

    await expect(
      authService.login({
        email: 'missing@example.com',
        password: 'securePass1',
      }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
