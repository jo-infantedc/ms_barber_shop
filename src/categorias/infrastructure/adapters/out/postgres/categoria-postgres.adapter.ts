import { Pool } from 'pg';

import { Categoria } from '../../../../domain/entities/categoria.entity.js';
import { CategoriaRepositoryPort } from '../../../../application/ports/out/categoria.repository.port.js';

export class CategoriaPostgresAdapter implements CategoriaRepositoryPort {
  constructor(private readonly pool: Pool) {}

  async obtenerTodas(): Promise<Categoria[]> {
    const resultado = await this.pool.query(
      `SELECT id_categoria, nombre, descripcion, activo
       FROM categoria_servicio
       ORDER BY id_categoria`,
    );

    return resultado.rows.map(
      (fila) =>
        new Categoria(
          fila.id_categoria,
          fila.nombre,
          fila.descripcion,
          fila.activo,
        ),
    );
  }

  async obtenerPorVigencia(vigencia: boolean): Promise<Categoria[]> {
    const resultado = await this.pool.query(
      `SELECT id_categoria, nombre, descripcion, activo
       FROM categoria_servicio
       WHERE activo = $1
       ORDER BY id_categoria`,
       [vigencia]
    );

    return resultado.rows.map(
      (fila) => 
        new Categoria(
          fila.id_categoria,
          fila.nombre,
          fila.descripcion,
          fila.activo
        ),
    );
  }

  async actualizar(categoria: Categoria): Promise<Categoria>{

    const resultado = await this.pool.query(
      `UPDATE CATEGORIA_SERVICIO 
       SET NOMBRE = $1,
          DESCRIPCION=$2,
          ACTIVO=$3  
       WHERE ID_CATEGORIA = $4
       RETURNING id_categoria, nombre, descripcion, activo`,
      [
        categoria.nombre,
        categoria.descripcion,
        categoria.activo,
        categoria.idCategoria
      ]
    );

    if (resultado.rowCount === 0){
      throw new Error("La Categoria no existe");
    }

    const fila = resultado.rows[0];

    return new Categoria(
      fila.id_categoria,
      fila.nombre,
      fila.descripcion,
      fila.activo
    );

  }

}