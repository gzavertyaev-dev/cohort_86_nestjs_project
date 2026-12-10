import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service.js';
import { LoginRequestDto } from './dto/requests/login-request.dto.js';

@Injectable()
class AuthService {}

export default AuthService;
