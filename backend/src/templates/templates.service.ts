import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}

  async list() {
    return this.prisma.template.findMany({
      include: { steps: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async get(id: string) {
    return this.prisma.template.findUnique({
      where: { id },
      include: { steps: true },
    });
  }

  async create(data: any, authorId: string) {
    return this.prisma.template.create({
      data: {
        name: data.name,
        authorId,
        steps: {
          create: data.steps.map((s: string, i: number) => ({
            text: s,
            order: i + 1,
          })),
        },
      },
      include: { steps: true },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.template.update({
      where: { id },
      data: {
        name: data.name,
        steps: {
          deleteMany: {},
          create: data.steps.map((s: string, i: number) => ({
            text: s,
            order: i + 1,
          })),
        },
      },
      include: { steps: true },
    });
  }
}
