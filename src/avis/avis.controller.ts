import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { AvisService } from './avis.service';
import { AvisStatus } from '@prisma/client';

@Controller('avis')
export class AvisController {
  constructor(private readonly avisService: AvisService) {}

  
  @Post()
  creer(@Body() data: { userId: number; comment: string; rating: number }) {
    return this.avisService.creer(data);
  }

  
  @Get('utilisateur/:userId')
  trouverParUtilisateur(@Param('userId') userId: string) {
    return this.avisService.trouverParUtilisateur(+userId);
  }

  
  @Get('admin/tous')
  trouverTout() {
    return this.avisService.trouverTout();
  }

  
  @Patch(':id/statut')
  modifierStatut(
    @Param('id') id: string,
    @Body('statut') statut: AvisStatus,
  ) {
    return this.avisService.modifierStatut(+id, statut);
  }

  
  @Delete(':id')
  supprimer(@Param('id') id: string) {
    return this.avisService.supprimer(+id);
  }

  @Get('public')
trouverPublic() {
  return this.avisService.trouverPublic();
}
}