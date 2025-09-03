import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { FacebookLoginDto } from '../dto/facebook-login.dto';
import { LoginResponseDto, UserResponseDto } from '../dto/user-response.dto';
import { UsersService } from './users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async facebookLogin(facebookData: FacebookLoginDto): Promise<LoginResponseDto> {
    // Create or update user in database
    const user = await this.usersService.createOrUpdateUser(facebookData);
    
    // Generate JWT token
    const payload = { 
      sub: user.id, 
      email: user.email,
      facebookId: user.facebookId 
    };
    
    const accessToken = this.jwtService.sign(payload);
    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') || '7d';
    
    // Map user to response DTO
    const userResponse: UserResponseDto = {
      id: user.id,
      facebookId: user.facebookId,
      name: user.name,
      email: user.email,
      profilePicture: user.profilePicture,
      isActive: user.isActive,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt,
    };
    
    return {
      user: userResponse,
      accessToken,
      expiresIn,
    };
  }

  async validateFacebookToken(accessToken: string): Promise<any> {
    try {
      // Verify Facebook access token by making a request to Facebook Graph API
      const response = await fetch(
        `https://graph.facebook.com/me?access_token=${accessToken}&fields=id,name,email,picture`
      );
      
      if (!response.ok) {
        throw new Error('Invalid Facebook token');
      }
      
      const userData = await response.json();
      return userData;
    } catch (error) {
      throw new Error('Facebook token validation failed');
    }
  }

  async getUserProfile(userId: number): Promise<UserResponseDto> {
    const user = await this.usersService.findById(userId);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    return {
      id: user.id,
      facebookId: user.facebookId,
      name: user.name,
      email: user.email,
      profilePicture: user.profilePicture,
      isActive: user.isActive,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt,
    };
  }
}
