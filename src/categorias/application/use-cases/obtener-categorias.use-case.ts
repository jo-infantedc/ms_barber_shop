import { Inject, Injectable } from '@nestjs/common';

import { Categoria } from '../../domain/entities/categoria.entity.js';
import {
  CATEGORIA_REPOSITORY,
  type CategoriaRepositoryPort,
} from '../ports/out/categoria.repository.port.js';

/*El ObtenerCategoriasUseCase solo conoce el contrato CategoriaRepositoryPort
y esto está bien, porque los use-cases están dentro del dominio del negocio y no tienen 
por qué saber */
/*
El caso de uso depende de una abstracción: CategoriaRepositoryPort, no de una tecnología concreta como PostgreSQL
*/
@Injectable()
export class ObtenerCategoriasUseCase {
  /*
  - @Inject(CATEGORIA_REPOSITORY): le indica a NestJS qué proveedor debe entregar.
  - : CategoriaRepositoryPort: establece qué contrato debe cumplir el objeto recibido
  Es decir, NestJS resuelve la dependencia mediante el token y TypeScript verifica la compatibilidad con el contrato.
  */
  constructor(
    @Inject(CATEGORIA_REPOSITORY) /*Cuando NestJS necesita construir una instancia de ObtenerCategoriasUseCase, 
                                  encuentra que su constructor necesita una dependencia identificada por
                                  CATEGORIA_REPOSITORY.
                                  Entonces busca ese token entre los proveedores registrados en CategoriasModule ...*/
    private readonly categoriaRepository: CategoriaRepositoryPort,
  ) {}

  async execute(): Promise<Categoria[]> {
    return this.categoriaRepository.obtenerTodas();
  }
}