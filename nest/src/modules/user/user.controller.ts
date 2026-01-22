import { Controller, Get, Put, Body, UseGuards, Request, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtGuard } from '../auth/guards/jwt.guard';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('profile')
  @UseGuards(JwtGuard)
  async getProfile(@Request() req: any) {
    return this.userService.getProfile(req.user.userId);
  }

  @Put('profile')
  @UseGuards(JwtGuard)
  async updateProfile(@Request() req: any, @Body() data: any) {
    return this.userService.updateProfile(req.user.userId, data);
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.userService.getProfile(id);
  }
}
