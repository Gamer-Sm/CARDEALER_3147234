import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customers/customers.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [CustomersModule, UsuariosModule, RolesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
