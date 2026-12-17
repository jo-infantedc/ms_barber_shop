import { Categoria } from "../../../domain/entities/categoria.entity.js";

/*El puerto establece el contrato que necesita el caso de uso*/
/*
CategoriaRepositoryPort es una interfaz de TypeScript. Sirve para definir el contrato y verificar los tipos durante 
el desarrollo, pero no existe como objeto en tiempo de ejecución. Por eso utilizamos @Inject(CATEGORIA_REPOSITORY) 
para que NestJS pueda identificar qué implementación debe entregar.
*/
export interface CategoriaRepositoryPort {
    obtenerTodas(): Promise<Categoria[]>;
    obtenerPorVigencia(vigencia: boolean): Promise<Categoria[]>;
    actualizar(categoria: Categoria): Promise<Categoria>;
}

/*Este Symbol (token) NestJs lo utiliza en categorias.module.ts para implementar ese contrato*/
export const CATEGORIA_REPOSITORY = Symbol('CATEGORIA_REPOSITORY');