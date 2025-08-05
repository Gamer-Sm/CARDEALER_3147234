import { Controller, Get, Post, Patch, Delete, Param, Put } from '@nestjs/common';
import { AppService } from './app.service';

@Controller("cars")
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post()
  CrearCarro(): string{
    return "Aqui se van a registrar los carros";
  }
  @Patch(":id")
  UpdateCarro(@Param ("id") id:string): string{
    return `Aqui se actualizaran los carros: ${id}`
  }
  @Delete(":id")
  DeleteCarro(@Param("id") id:string): string{
    return `Aqui se eliminaran los carros: ${id}`
  }









}
