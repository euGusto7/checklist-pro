import { Controller, Get, Post, Body, Patch, Headers } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Get()
  async all() {
    return this.users.findAll();
  }

  @Post()
  async create(@Body() body: any, @Headers('authorization') auth: string) {
    const role = (auth && auth.split(' ')[1]) ? require('jsonwebtoken').verify(auth.split(' ')[1], 'VERY_SECRET_KEY_CHANGE_ME').role : null;
    return this.users.create(body, role);
  }

  @Patch(':id/role')
  async changeRole(@Body() body: any, @Headers('authorization') auth: string) {
    const role = (auth && auth.split(' ')[1]) ? require('jsonwebtoken').verify(auth.split(' ')[1], 'VERY_SECRET_KEY_CHANGE_ME').role : null;
    return this.users.updateRole(body.id, body.role, role);
  }
}
