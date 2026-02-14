import { Module } from '@nestjs/common';
import { AvisService } from './avis.service';
import { AvisController } from './avis.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [AvisController],
  providers: [AvisService, PrismaService],
  exports: [AvisService],
})
export class AvisModule {}