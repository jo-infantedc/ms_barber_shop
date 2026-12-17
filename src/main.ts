import { NestFactory } from '@nestjs/core'; //NestFactory es una clase que proporciona métodos para crear una aplicación NestJS 
import { AppModule } from './app.module.js'; //módulo principal desde donde NestJS comienza a identificar y organizar los componentes de nuestra aplicación.

async function bootstrap() { 
  //1. Inicio del Arranque
  const app = await NestFactory.create(AppModule);
  
  //(Opcional) Configuraciones globales: pipes, cors, prefijos de ruta, etc.

  //2. Fin del arranque y encendido del servidor
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
