import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from 'src/users/users.service';
import { Request } from 'express';
export interface IAccessJwtPayload {
  id: string;
  role: string;
  email: string;
  iat?: number;
  exp?: number;
}

@Injectable()
export class RefreshTokenStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(private readonly usersService: UsersService) {
    super({
      secretOrKey: process.env.JWT_REFRESH_SECRET as string,
      jwtFromRequest: ExtractJwt.fromBodyField('refreshToken'),
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: any) {
    const refreshToken = req.body.refreshToken;
    if (!refreshToken) {
      throw new UnauthorizedException(
        'Refresh token not found in request body',
      );
    }
    const user = await this.usersService.findById(payload.id);

    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    return {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      refreshToken,
    };
  }
}
