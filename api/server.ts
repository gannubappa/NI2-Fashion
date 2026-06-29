import express from "express";

export function createApiServer() {
  const app = express();
  app.use(express.json());

  app.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok", service: "ni2-fashion-api" });
  });

  return app;
}
