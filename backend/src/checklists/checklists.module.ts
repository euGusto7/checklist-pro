import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma.module';
import { ChecklistsService } from './checklists.service';
import { ChecklistsController } from './checklists.controller';

@Module({
  imports: [PrismaModule],
  providers: [ChecklistsService],
  controllers: [ChecklistsController],
})
export class ChecklistsModule { }
