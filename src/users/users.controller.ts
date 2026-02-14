import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from '@prisma/client';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  
  async getAllUsers() {
    return this.usersService.findAll();
  }

  @Patch(':id/role')
  async changeRole(
    @Param('id') id: string, 
    @Body('role') role: Role
  ) {
    return this.usersService.updateRole(+id, role);
  }


  
  @Patch(':id/promouvoir-livreur')
  async rendreLivreur(
    @Param('id') id: string, 
    @Body('vehicule') vehicule: string
  ) {
    return this.usersService.promouvoirEnLivreur(+id, vehicule);
  }
  
}