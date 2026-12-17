export class Categoria {
    constructor(
        public readonly idCategoria: number,
        public readonly nombre: string,
        public readonly descripcion: string | null,
        public readonly activo: boolean
    ){}
}