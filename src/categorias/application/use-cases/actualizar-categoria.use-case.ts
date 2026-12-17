import { Inject, Injectable } from "@nestjs/common";
import { Categoria } from "../../domain/entities/categoria.entity.js";
import { CATEGORIA_REPOSITORY,
     type CategoriaRepositoryPort 
 } from "../ports/out/categoria.repository.port.js";

 @Injectable()
 export class ActualizarCategoriaUseCase{
    constructor(
        @Inject(CATEGORIA_REPOSITORY)
        private readonly categoriaRepository: CategoriaRepositoryPort
    ){}

    async execute(categoria: Categoria): Promise<Categoria>{
        return this.categoriaRepository.actualizar(categoria);
    }
 }