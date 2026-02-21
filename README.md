# Backend Test VPS

Backend simple con Express y TypeScript para probar VPS.

## Instalación

```bash
npm install
```

## Scripts

- `npm run dev` - Ejecutar en modo desarrollo con ts-node
- `npm run build` - Compilar TypeScript a JavaScript
- `npm start` - Ejecutar en producción (requiere build previo)
- `npm run start:dev` - Ejecutar con nodemon (auto-reload)

## Endpoints

- `GET /` - Información del servidor y endpoints disponibles
- `GET /health` - Health check del servidor
- `GET /time` - Hora actual del servidor
- `GET /status` - Estado y estadísticas del servidor
- `GET /ping` - Endpoint simple de ping/pong

## Variables de entorno

- `PORT` - Puerto del servidor (default: 3000)
- `NODE_ENV` - Ambiente de ejecución (development/production)
