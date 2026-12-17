//Responsabilidad: Define cómo crear y configurar una conexión (Pool) a PostgreSQL
import 'dotenv/config';
import { Pool } from 'pg';//pg es la librería de Node.js que nos permite comunicarnos con PostgreSQL. 
                          //Pool: es una clase proporcionada por pg que administra un conjunto de conexiones a PostgreSQL
                          //Por defecto, pg permite hasta 10 conexiones simultáneas por pool, aunque podemos modificar ese límite con la propiedad max

//Estamos creando un identificador único (token único) que representa nuestro proveedor de conexiones a PostgreSQL.
//Este es el token que identifica al proveedor
//Etiqueta que NestJS utilizará para identificar un proveedor dentro de su contenedor de inyección de dependencias.
export const POSTGRES_POOL = Symbol('POSTGRES_POOL');  //--> POSTGRES_POOL: Token de Identificación
                                                       //--> Proveedor de PostgreSQL: El objeto que posteriormente registraremos en NestJS
                                                       // Podriamos utilizar un string, pero un string puede coincidir a
                                                      //accidentalmente, en cambio los symbol dan unicidad. 


//El postgresPoolProvider es un objeto que describe como NestJs debe crear y registrar un proveedor
//Este es el objeto que describe al proveedor
//Constante que almacena un objeto de JavaScript
//Objeto con dos propiedades: provide, useFactory
//No es un objeto cualquiera, desde la perspectiva de NestJs es un Custom Provider (Proveedor Personalizado)
//Este es el proveedor que construye la instancia de Pool <----
export const postgresPoolProvider = {
  provide: POSTGRES_POOL, //El identificador de este proveedor será: token POSTGRES_POOL,
                          //Provide establece el token que identificará al proveedor dentro del contenedor de dependencias
                          //"Cuando alguien solicite la dependencia identificada con este token, utiliza la configuración de este proveedor"
  useFactory: () => { //La propiedad useFactory recibe una función que NestJS ejecutará para obtener la instancia que proporcionará a los componentes que soliciten el token
                      //No estamos creando aún la instancia de Pool. Estamos entregando una función que cuando se ejecute 
                      //creará una instancia. 
    return new Pool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 5432),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });
  },
};