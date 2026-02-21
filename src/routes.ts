import { Router, Request, Response } from "express";

const router = Router();

const startTime = new Date();

router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Backend Test VPS",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      time: "/time",
      status: "/status",
      ping: "/ping",
    },
  });
});

router.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
    message: "Server running correctly",
    timestamp: new Date().toISOString(),
  });
});

router.get("/time", (req: Request, res: Response) => {
  const now = new Date();
  res.status(200).json({
    timestamp: now.toISOString(),
    date: now.toLocaleDateString("es-ES"),
    time: now.toLocaleTimeString("es-ES"),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    unix: Math.floor(now.getTime() / 1000),
  });
});

router.get("/status", (req: Request, res: Response) => {
  const uptime = Date.now() - startTime.getTime();
  const uptimeSeconds = Math.floor(uptime / 1000);
  const uptimeMinutes = Math.floor(uptimeSeconds / 60);
  const uptimeHours = Math.floor(uptimeMinutes / 60);

  res.status(200).json({
    server: "Test VPS Backend",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    nodeVersion: process.version,
    platform: process.platform,
    uptime: {
      milliseconds: uptime,
      seconds: uptimeSeconds,
      minutes: uptimeMinutes,
      hours: uptimeHours,
      formatted: `${uptimeHours}h ${uptimeMinutes % 60}m ${uptimeSeconds % 60}s`,
    },
    memory: {
      rss: `${Math.round(process.memoryUsage().rss / 1024 / 1024)} MB`,
      heapTotal: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)} MB`,
      heapUsed: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`,
      external: `${Math.round(process.memoryUsage().external / 1024 / 1024)} MB`,
    },
    startedAt: startTime.toISOString(),
    currentTime: new Date().toISOString(),
  });
});

router.get("/ping", (req: Request, res: Response) => {
  res.status(200).json({
    message: "pong",
    timestamp: new Date().toISOString(),
  });
});

export default router;
