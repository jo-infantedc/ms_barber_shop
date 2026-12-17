import { Module } from '@nestjs/common';
import { Pool } from 'pg';

import { PostgresModule } from '../database/postgres/postgres.module.js';
import { POSTGRES_POOL } from '../database/postgres/postgres.provider.js';

import { CATEGORIA_REPOSITORY } from './application/ports/out/categoria.repository.port.js';
import { ObtenerCategoriasUseCase } from './application/use-cases/obtener-categorias.use-case.js';
import { ObtenerCategoriasPorVigenciaUseCase } from './application/use-cases/obtener-categorias-por-vigencia.use-case.js';
import { ActualizarCategoriaUseCase } from './application/use-cases/actualizar-categoria.use-case.js';

import { CategoriaController } from './infrastructure/adapters/in/http/categoria.controller.js';
import { CategoriaPostgresAdapter } from './infrastructure/adapters/out/postgres/categoria-postgres.adapter.js';

@Module({
  imports: [PostgresModule],
  controllers: [CategoriaController],
  providers: [
    /*Acá estamos construyendo CategoriaPostgresAdapter y lo registramos bajo el nombre de CATEGORIA_REPOSITORY*/
    /*Es decir esto es un proveedor que tiene el identificador CATEGORIA_REPOSITORY*/
    {
      provide: CATEGORIA_REPOSITORY, //Token bajo el cual queda disponible el adaptador
                                    /*Utilizamos CATEGORIA_REPOSITORY porque el resultado de nuestra fábrica
                                    es una instancia de CategoriaPostgresAdapter, y queremos que NestJs la registre
                                    como implmentación de nuestro puerto CategoriaRepositoryPort así cuando el caso de uso 
                                    solicita:
                                    @Inject(CATEGORIA_REPOSITORY)
                                    private readonly categoriaRepository: CategoriaRepositoryPort 
                                    NestJs le entrega el adaptador que construimos
                                    */
      useFactory: (pool: Pool) => new CategoriaPostgresAdapter(pool), /*2. NestJs toma la dependica que encontró y se la entrega 
                                a la función, luego de ello */
      inject: [POSTGRES_POOL], /*1. Le estamos diciendo a NestJs: "Para Construir este proveedor, necesito que me entregues 
                                la dependencia identificada con el token POSTGRES_POOL"
                                Como CategoriasModule importa PostgresModule, puede acceder al proveedor postgresPoolProvider
                                que este exporta, el token de ese proveedor es POSTGRES_POOL*/
                                /*Conclusión: inject es una lista de dependencias que NestJS debe resolver y entregar, en el mismo orden, a 
                                la función useFactory.*/
    },
    ObtenerCategoriasUseCase, //esta es la forma abreviada de registrar un proveedor de tipo clase
                              //la otra forma es registrar el proveedor mediante una fábrica, como lo hicimos con el proveedor de arriba 
   ObtenerCategoriasPorVigenciaUseCase,
   ActualizarCategoriaUseCase
  ],
  exports: [ObtenerCategoriasUseCase,
    ObtenerCategoriasPorVigenciaUseCase,
    ActualizarCategoriaUseCase
  ],
})
export class CategoriasModule {}