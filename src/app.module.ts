import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { PrismaModule } from './prisma.module'; 
import { UsersModule } from './users/users.module';
import { AvisModule } from './avis/avis.module';
//import { LivreurService } from './livreur/livreur.service';
import { LivreurModule } from './livreur/livreur.module'
import { StatsModule } from './stats/stats.module'



@Module({
  imports: [
    AuthModule, 
    ProductsModule, 
    OrdersModule, 
    PrismaModule,
    UsersModule,
    AvisModule,
    LivreurModule,
    StatsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}