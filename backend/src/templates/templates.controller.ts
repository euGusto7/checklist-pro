import { Controller, Post, Get, Put, Param, Body, Headers, ForbiddenException } from '@nestjs/common';
import { TemplatesService } from './templates.service';
import * as jwt from 'jsonwebtoken';

@Controller('templates')
export class TemplatesController {
  constructor(private t: TemplatesService) {}

  private getPayload(auth: string) {
    if (!auth) throw new ForbiddenException('Token ausente');
    const token = auth.split(' ')[1];
    if (!token) throw new ForbiddenException('Token inválido');
    return jwt.verify(token, 'VERY_SECRET_KEY_CHANGE_ME') as any;
  }

  @Post()
  async create(@Body() body: any, @Headers('authorization') auth: string) {
    const payload = this.getPayload(auth);
    if (payload.role !== 'ADMIN')
      throw new ForbiddenException('Somente ADMIN pode criar templates');

    return this.t.create(body, payload.sub);
  }

  @Get()
  async list() {
    return this.t.list();
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    return this.t.get(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: any,
    @Headers('authorization') auth: string,
  ) {
    const payload = this.getPayload(auth);
    if (payload.role !== 'ADMIN')
      throw new ForbiddenException('Somente ADMIN pode editar templates');

    return this.t.update(id, body);
  }
}
