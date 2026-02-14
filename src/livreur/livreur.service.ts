import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class LivreurService {
  constructor(private prisma: PrismaService) {}
  

  
  async obtenirFileAttente() {
    return this.prisma.livreur.findMany({
      where: { estDisponible: true },
      orderBy: { disponibleDepuis: 'asc' }, 
      include: {
        user: {
          select: { name: true, phone: true, email: true }
        }
      }
    });
  }

  
  async mettreAJourDisponibilite(userId: number, disponible: boolean) {
  return this.prisma.livreur.upsert({
    where: { userId: userId },
    update: { 
      estDisponible: disponible,
      disponibleDepuis: disponible ? new Date() : null 
    },
    create: {
      userId: userId,
      vehiculeType: "Non spécifié", 
      estDisponible: disponible,
      disponibleDepuis: new Date()
    },
  });
}

  
  async creerProfil(data: { userId: number; vehiculeType: string; matricule?: string }) {
    return this.prisma.livreur.create({
      data: {
        userId: data.userId,
        vehiculeType: data.vehiculeType,
        matricule: data.matricule,
        estDisponible: true,
        disponibleDepuis: new Date(),
      },
    });
  }

  async trouverCommandeActive(userId: number) {
  return this.prisma.order.findFirst({
    where: {
     
      livreur: {
        userId: userId 
      },
      
      status: 'ASSIGNED' 
    },
    include: {
      user: true, 
      items: {
        include: { product: true } 
      }
    }
  });
}


}