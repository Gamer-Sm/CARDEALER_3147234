import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
  // Datos de usuarios
  //private: solo se puede usar
  // al interios del servicio

  private clientes: Usuario[] = [
    new Usuario(1, 'Heidy', 'Romero', new Date('1990-01-01')),
    new Usuario(2, 'Dani', 'Aguiar', new Date('1985-05-15')),
    new Usuario(3, 'Daniela', 'Romero Aguiar', new Date('2000-10-20'), false),
    // Puedes agregar más usuarios de prueba aquí
  ];




  create(nuevoCliente){
  this.clientes.push(nuevoCliente);
  return nuevoCliente; // Retorna el usuario creado

  };
  

  findAll() {
    return this.clientes;
  }

  findOne(id: number) {
    let usuarioABuscar = this.clientes.find(function(U: Usuario){
      return U.id === id; 
    })
    return usuarioABuscar;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    this.clientes = this.clientes.filter(function(cliente){
      return cliente.id !== id;
    });
    return `Cliente con id:   ${id}   eliminado`;
    }
}
