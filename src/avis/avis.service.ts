import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { AvisStatus } from '@prisma/client';

@Injectable()
export class AvisService {
  constructor(private prisma: PrismaService) {}

  
  async creer(data: { userId: number; comment: string; rating: number }) {
    return this.prisma.avis.create({
      data: {
        comment: data.comment,
        rating: data.rating,
        userId: data.userId,
        status: 'PENDING', 
      },
    });
  }

  
  async trouverParUtilisateur(userId: number) {
    return this.prisma.avis.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

 
  async trouverTout() {
    return this.prisma.avis.findMany({
      include: {
        user: {
          select: { name: true, email: true } 
        }
      },
      orderBy: { createdAt: 'desc' },
    });
  }

 
  async modifierStatut(id: number, statut: AvisStatus) {
    return this.prisma.avis.update({
      where: { id },
      data: { status: statut },
    });
  }

  
  async supprimer(id: number) {
    return this.prisma.avis.delete({
      where: { id },
    });
  }

  async trouverPublic() {
  return this.prisma.avis.findMany({
    where: { status: 'APPROVED' },
    include: { 
      user: { select: { name: true } } 
    },
    orderBy: { createdAt: 'desc' }
  });
}
  
}

