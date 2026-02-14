import { Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOrderDto) {
    return this.prisma.order.create({
      data: {
        userId: dto.userId,
        total: dto.total,
        status: "PENDING",
        items: {
          create: dto.items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price*item.quantity
          }))
        }
      },
      include: { items: true }
    });
  }

  
  async findAll() {
    return this.prisma.order.findMany({
      include: { 
        user: true, 
        items: { include: { product: true } } 
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  
  async findByUser(userId: number) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  
  
 async updateStatus(id: number, status: string) {
  return this.prisma.order.update({
    where: { id: id },
    data: { status: status },
  });
}
 
async findMyOrders(userId: number) {
  return this.prisma.order.findMany({
    where: { userId },
    include: { 
      items: { 
        include: { product: true } 
      } 
    },
    orderBy: { createdAt: 'desc' }
  });
}

async obtenirDetailsAffectation(orderId: number) {
  return this.prisma.order.findUnique({
    where: { id: orderId },
    include: {
      assignedBy: {
        select: { name: true, email: true } 
      },
      livreur: {
        include: { user: { select: { name: true } } } 
      }
    }
  });
}

  async assignerCommande(orderId: number, data: { livreurId: number, employeeId: number }) {
  return this.prisma.$transaction([
    this.prisma.order.update({
      where: { id: orderId },
      data: {
        livreurId: data.livreurId,
        assignedById: data.employeeId,
        status: 'ASSIGNED', 
      },
    }),
    this.prisma.livreur.update({
      where: { id: data.livreurId },
      data: { estDisponible: false },
    }),
  ]);
}
 
async trouverCommandeActivePourLivreur(userId: number) {
  const livreur = await this.prisma.livreur.findUnique({
    where: { userId: userId }
  });

  if (!livreur) return null;

  return this.prisma.order.findFirst({
    where: {
      livreurId: livreur.id, 
      status: 'ASSIGNED'
    },
    include: {
      user: true,
      items: { include: { product: true } }
    }
  });
}

  
  async finaliserLivraison(orderId: number) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Mettre à jour le statut de la commande
      const order = await tx.order.update({
        where: { id: orderId },
        data: { status: 'COMPLETED' },
      });

      
      if (order.livreurId) {
        await tx.livreur.update({
          where: { id: order.livreurId },
          data: {
            estDisponible: true,
            disponibleDepuis: new Date(), 
          },
        });
      }

      return order;
    });
  }
  async trouverHistoriqueLivreur(userId: number) {
  return this.prisma.order.findMany({
    where: {
      livreur: { userId: userId },
      status: 'COMPLETED'
    },
    include: { user: true },
    orderBy: { createdAt: 'desc' } 
  });
}


}