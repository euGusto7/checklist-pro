import { Controller, Post, Get, Body, Headers, Patch, Param, ForbiddenException, NotFoundException } from '@nestjs/common';
import { ChecklistsService } from './checklists.service';
import * as jwt from 'jsonwebtoken';

@Controller('checklists')
export class ChecklistsController {
  constructor(private svc: ChecklistsService) { }

  @Post()
  async create(@Body() body: any, @Headers('authorization') auth: string) {
    const userId = (auth && auth.split(' ')[1]) ? require('jsonwebtoken').verify(auth.split(' ')[1], 'VERY_SECRET_KEY_CHANGE_ME').sub : null;
    return this.svc.create(body, userId);
  }

  @Get()
  async list() {
    return this.svc.list();
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.svc.get(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() data: any,
    @Headers('authorization') auth: string
  ) {
    if (!auth) throw new ForbiddenException('Token ausente');

    const token = auth.split(' ')[1];
    const payload: any = jwt.verify(token, 'VERY_SECRET_KEY_CHANGE_ME');

    const checklist = await this.svc.get(id);

    if (!checklist) throw new NotFoundException('Checklist não encontrado');

    if (payload.role === 'USER' && checklist.userId !== payload.sub) {
      throw new ForbiddenException('Permissão negada');
    }

    return this.svc.update(id, data, payload.sub);
  }


  @Post(':id/conferir')
  async conferirChecklist(
    @Param('id') id: string,
    @Headers('authorization') auth: string,
  ) {
    if (!auth) throw new ForbiddenException('Token ausente');
    const token = auth.split(' ')[1];
    const payload: any = jwt.verify(token, 'VERY_SECRET_KEY_CHANGE_ME');

    if (payload.role !== 'ADMIN') {
      throw new ForbiddenException('Somente ADMIN pode conferir checklists');
    }

    return this.svc.conferir(id, payload.sub);
  }

  @Patch(':id/delete')
  async deleteChecklist(
    @Param('id') id: string,
    @Headers('authorization') auth: string
  ) {
    if (!auth) throw new ForbiddenException('Token ausente');

    const token = auth.split(' ')[1];
    const payload: any = jwt.verify(token, 'VERY_SECRET_KEY_CHANGE_ME');

    if (payload.role !== "ADMIN") {
      throw new ForbiddenException('Somente ADMIN pode deletar checklists');
    }

    return this.svc.delete(id);
  }

}
