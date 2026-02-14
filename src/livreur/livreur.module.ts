import { Module } from '@nestjs/common';
import { LivreurService } from './livreur.service';
import { LivreurController } from './livreur.controller';
import { PrismaService } from '../prisma.service';
import { OrdersModule } from '../orders/orders.module'

@Module({
  imports: [OrdersModule],
  controllers: [LivreurController],
  providers: [LivreurService, PrismaService],
  exports: [LivreurService],
})
export class LivreurModule {}