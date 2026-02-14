import { Controller, Get, Patch, Body, Param, Post } from '@nestjs/common';
import { LivreurService } from './livreur.service';
import { OrdersService } from 'src/orders/orders.service';

@Controller('livreurs')
export class LivreurController {
  constructor(
    private readonly livreurService: LivreurService, // Premier service
    private readonly ordersService: OrdersService
  ) {}

  
  @Get('disponibles')
  obtenirFileAttente() {
    return this.livreurService.obtenirFileAttente();
  }

 
  @Patch('statut/:userId')
  modifierStatut(
    @Param('userId') userId: string,
    @Body('estDisponible') estDisponible: boolean
  ) {
    return this.livreurService.mettreAJourDisponibilite(+userId, estDisponible);
  }

 
  @Post('profil')
  creerProfil(@Body() data: { userId: number; vehiculeType: string; matricule?: string }) {
    return this.livreurService.creerProfil(data);
  }

  
@Get('livreur/active/:userId')
trouverCommandeActive(@Param('userId') userId: string) {
  return this.ordersService.trouverCommandeActivePourLivreur(+userId);
}


@Patch(':id/completer')
finaliserLivraison(@Param('id') id: string) {
  return this.ordersService.finaliserLivraison(+id);
}
@Get('history/:userId') 
obtenirHistorique(@Param('userId') userId: string) {
  return this.ordersService.trouverHistoriqueLivreur(+userId);
}




}