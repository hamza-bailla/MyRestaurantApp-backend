import { Injectable, UnauthorizedException, BadRequestException,InternalServerErrorException,ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  

 
  async login(email: string, pass: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    
    if (!user || user.password !== pass) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const { password, ...result } = user;
    return {
      message: 'Connexion réussie',
      user: result,
    };
  }

  async register(data: any) {
  
  try{
    return this.prisma.user.create({
    data: {
      email: data.email,
      password: data.password,
      name: data.name,
      phone: data.phone,
      address: data.address,
      role: 'CLIENT', 
    },
  });

  }catch(error){
    
    if (error.code === 'P2002') {
      throw new ConflictException("Cet email est déjà utilisé !"); 
      
    }
    
   
    throw new InternalServerErrorException("Erreur de connexion à la base de données");
  }
  
  
}






async getProfileByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { 
        email: email 
      },
      
    });
    
  }

}