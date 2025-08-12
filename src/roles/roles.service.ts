import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  // Lista en memoria de roles
  private roles: Role[] = [
    new Role(1, 'Administrador', 'Editor del sistema', 'Acceso total al sistema'),
    new Role(2, 'Usuario', 'Puede editar su perfil', 'Acceso limitado'),
    new Role(3, 'Visitante', 'Solo puede ver contenido', 'Acceso de solo lectura'),
  ];

  create(nuevoRol: Role) {
    this.roles.push(nuevoRol);
    return nuevoRol; // Retorna el rol creado
  }

  findAll() {
    return this.roles;
  }

  findOne(id: number) {
    let rolabuscar = this.roles.find(function(r: Role){
      return r.id === id;
    })
    return rolabuscar; // Retorna el rol encontrado o undefined si no existe
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    const index = this.roles.findIndex((rol) => rol.id === id);
    if (index !== -1) {
      this.roles[index] = { ...this.roles[index], ...updateRoleDto };
      return this.roles[index];
    }
    return null; // Si no encuentra el rol
  }

  remove(id: number) {
    this.roles = this.roles.filter(function(rol){

      return rol.id !== id;
    });
    return `Rol con id: ${id} eliminado`;
  }
}
