import { Controller, Get, Query, ParseBoolPipe, Put, Body } from '@nestjs/common';
import { ObtenerCategoriasUseCase } from '../../../../application/use-cases/obtener-categorias.use-case.js';
import { ObtenerCategoriasPorVigenciaUseCase } from '../../../../application/use-cases/obtener-categorias-por-vigencia.use-case.js';
import { ActualizarCategoriaUseCase } from '../../../../application/use-cases/actualizar-categoria.use-case.js';
import { Categoria } from '../../../../domain/entities/categoria.entity.js';

@Controller('categorias')
export class CategoriaController {
  constructor(
    private readonly obtenerCategoriasUseCase: ObtenerCategoriasUseCase,
    private readonly obtenerCategoriasPorVigenciaUseCase: ObtenerCategoriasPorVigenciaUseCase,
    private readonly actualizarCategoriaUseCase: ActualizarCategoriaUseCase
  ) {}

  @Get()
  async obtenerCategorias() {
    return this.obtenerCategoriasUseCase.execute();
  }

  @Get('vigencia')
  async obtenerCategoriasPorVigencia(@Query('vigencia', ParseBoolPipe) vigencia: boolean) {
    return this.obtenerCategoriasPorVigenciaUseCase.execute(vigencia);
  }

  @Put('actualizar')
  async actualizarCategoria(@Body() categoria: Categoria){
    return this.actualizarCategoriaUseCase.execute(categoria);
  }
}