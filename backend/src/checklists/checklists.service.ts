import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ChecklistsService {
  constructor(private prisma: PrismaService) { }

  async create(data: any, userId?: string) {
    const ck = await this.prisma.checklist.create({
      data: {
        equipamento: data.equipamento,
        etiqueta: data.etiqueta,
        patrimonio: data.patrimonio,
        setor: data.setor,
        status: "PENDENTE",
        userId,
        templateId: data.templateId,
        steps: {
          create: data.steps.map((s: any, i: number) => ({
            text: s.text,
            done: !!s.done,
            order: i + 1,
          })),
        },
      },
      include: {
        steps: true,
        user: true,
        conferidoPor: true,
      },
    });

    return ck;
  }

  async conferir(id: string, adminId: string) {
    return this.prisma.checklist.update({
      where: { id },
      data: {
        status: 'FINALIZADO',
        conferidoPorId: adminId,
        conferidoEm: new Date(),
      },
      include: {
        user: true,
        conferidoPor: true,
        steps: true,
      }
    });
  }

  async list() {
    return this.prisma.checklist.findMany({
      include: {
        steps: true,
        user: {
          select: {
            id: true,
            username: true,
          },
        },
        atualizadoPor: {
          select: {
            id: true,
            username: true,
          },
        },
        conferidoPor: {
          select: {
            id: true,
            username: true,
          },
        },
      }
      ,
      orderBy: { createdAt: 'desc' },
    });
  }

  async get(id: string) {
    return this.prisma.checklist.findUnique({
      where: { id },
      include: {
        steps: true,
        user: {
          select: {
            id: true,
            username: true,
            role: true,
          },
        },
        atualizadoPor: {
          select: {
            id: true,
            username: true,
          }
        },
        conferidoPor: {
          select: {
            id: true,
            username: true,
          }
        }
      },
    });
  }


  async update(id: string, data: any, atualizadoPorId: string) {
    const allDone = data.steps.every((s: any) => s.done === true);

    return this.prisma.checklist.update({
      where: { id },
      data: {
        equipamento: data.equipamento,
        etiqueta: data.etiqueta,
        patrimonio: data.patrimonio,
        setor: data.setor,

        status: allDone ? "FINALIZADO" : "PENDENTE",

        atualizadoPorId: atualizadoPorId,

        steps: {
          deleteMany: {},
          create: data.steps.map((s: any, i: number) => ({
            text: s.text,
            done: s.done,
            order: i + 1
          }))
        }
      },
      include: {
        steps: true,
        user: true,
        atualizadoPor: true,
        conferidoPor: true
      }
    });
  }

  async delete(id: string) {
    await this.prisma.checklistStep.deleteMany({
      where: { checklistId: id }
    });

    return this.prisma.checklist.delete({
      where: { id }
    });
  }
}