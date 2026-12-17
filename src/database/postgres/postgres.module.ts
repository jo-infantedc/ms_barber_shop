//postgres.module.ts es una clase que respenta un módulo de NestJs
//Registra ese proveedor (postgres.provider.ts) en NestJS y permite que otros módulos lo utilicen
import { Module } from '@nestjs/common';
import { postgresPoolProvider } from './postgres.provider.js';

@Module({ //es un decorador en NestJs que permite definir cómo está organizado el módulo
  providers: [postgresPoolProvider], //Aca estamos registrando ese proveedor en NestJs
                                     //Acá indicamos que se registre el postgresPoolProvider dentro de este módulo
                                     //Estamos incorporando ese objeto dentro del arreglo providers 
                                     //Estamos diciéndole a NestJS que este módulo utilizará y administrará el proveedor 
                                     // que definimos para crear nuestro Pool de PostgreSQL.
  exports: [postgresPoolProvider],  //Esta propiedad nos permite compartir proveedores entre módulos
                                   //CategoriasModule: necesita utilizar ese proveedor para construir CategoriaPostgresAdapter
})
export class PostgresModule {} //PostgresModulo es la clase que presenta nuestro modulo