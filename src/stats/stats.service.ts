import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}
  async getDashboardStats() {
 
  const revenue = await this.prisma.order.aggregate({
    _sum: { total: true },
    where: { status: 'COMPLETED' },
  });

  
  const salesEvolution = await this.prisma.order.findMany({
    where: { status: 'COMPLETED' },
    select: { createdAt: true, total: true },
    orderBy: { createdAt: 'asc' },
    take: 100, 
  });

  
  const topProductsRaw = await this.prisma.orderItem.groupBy({
    by: ['productId'],
    _count: { productId: true },
    orderBy: { _count: { productId: 'desc' } },
    take: 5,
  });

  
  const topProducts = await Promise.all(
    topProductsRaw.map(async (item) => {
      const product = await this.prisma.product.findUnique({
        where: { id: item.productId },
        select: { name: true },
      });
      return {
        name: product?.name || 'Inconnu',
        count: item._count.productId,
      };
    }),
  );

  return {
    totalRevenue: revenue._sum?.total || 0,
    salesEvolution,
    topProducts,
  };
}





}