import React from "react";
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "@/App";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.static(path.resolve(__dirname, "../../dist/client")));
app.get("/{*path}", (req, res) => {
  const html = renderToString(
    <StaticRouter location={req.url}>
      <App />
    </StaticRouter>);
  res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>React SSR</title>
        </head>
        <body>
          <div id="root">${html}</div>
          <script src="/index.js"></script>
        </body>
      </html>
    `);
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});

