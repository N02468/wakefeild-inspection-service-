import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
import express from 'express';
import mongoose from "mongoose";
import  cors from 'cors';
import dotenv from "dotenv";
dotenv.config();
import reportRoutes from "./routes/reportRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running");
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });

app.use("/api/reports", reportRoutes);

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <title>API Status</title>

      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family:'Comic-Neue',cursive;
        }

        body {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at top left, #1e293b 0%, transparent 35%),
            radial-gradient(circle at bottom right, #0f766e 0%, transparent 30%),
            #020617;
          color: #f8fafc;
        }

        .container {
          width: 100%;
          max-width: 620px;
          padding: 42px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          background: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow:
            0 25px 60px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .status {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 14px;
          margin-bottom: 24px;
          border-radius: 999px;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: #86efac;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 12px rgba(34, 197, 94, 0.8);
        }

        h1 {
          font-size: clamp(32px, 6vw, 48px);
          line-height: 1.05;
          letter-spacing: -0.04em;
          margin-bottom: 16px;
        }

        .description {
          color: #94a3b8;
          font-size: 16px;
          line-height: 1.7;
          margin-bottom: 30px;
        }

        .info {
          display: grid;
          gap: 12px;
        }

        .info-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 16px 18px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.07);
        }

        .label {
          color: #64748b;
          font-size: 13px;
          font-weight: 600;
        }

        .value {
          color: #e2e8f0;
          font-size: 14px;
          font-weight: 700;
          font-family: "SFMono-Regular", Consolas, monospace;
        }

        .footer {
          margin-top: 28px;
          padding-top: 22px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          color: #64748b;
          font-size: 13px;
          text-align: center;
        }

        @media (max-width: 600px) {
          .container {
            padding: 28px 22px;
            border-radius: 20px;
          }

          .info-card {
            align-items: flex-start;
            flex-direction: column;
            gap: 6px;
          }
        }
      </style>
    </head>

    <body>
      <main class="container">

        <div class="status">
          <span class="dot"></span>
          System Operational
        </div>

        <h1>API is running.</h1>

        <p class="description">
          Application Programming Interface is running successfully
          and ready to accept requests.
        </p>

        <section class="info">
          <div class="info-card">
            <span class="label">Environment</span>
            <span class="value">Development</span>
          </div>

          <div class="info-card">
            <span class="label">Status</span>
            <span class="value">200 OK</span>
          </div>

          <div class="info-card">
            <span class="label">Database</span>
            <span class="value">MongoDB Atlas</span>
          </div>
        </section>

        <div class="footer">
          Backend service is online and operational.
        </div>

      </main>
    </body>
    </html>
  `);
});