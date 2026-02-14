import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: { livreurProfile: true } 
    });
  }

  
  async updateRole(id: number, role: Role) {
    return this.prisma.user.update({
      where: { id },
      data: { role },
    });
  }


  async promouvoirEnLivreur(userId: number, vehicule: string) {
    return this.prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: { role: Role.DELIVERY },
      });
      return await tx.livreur.create({
        data: {
          userId: userId,
          vehiculeType: vehicule,
          estDisponible: false,
          disponibleDepuis: new Date(),
        },
      });
    });
  }
}