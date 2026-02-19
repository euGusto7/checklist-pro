import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  async findAll() {
    return this.prisma.user.findMany({ select: { id: true, username: true, role: true, createdAt: true } });
  }

  async findByUsername(username: string) {
    return this.prisma.user.findUnique({ where: { username } });
  }

  async create(data: { username: string; password: string; role?: string }, requesterRole?: string) {
    if (requesterRole !== 'ADMIN') throw new ForbiddenException();
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(data.password, salt);
    return this.prisma.user.create({ data: { username: data.username, password: hash, role: data.role || 'USER' } });
  }

  async updateRole(id: string, role: string, requesterRole?: string) {
    if (requesterRole !== 'ADMIN') throw new ForbiddenException();
    return this.prisma.user.update({ where: { id }, data: { role } });
  }
}
