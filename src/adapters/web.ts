import express, { type Express } from "express";

export interface PlatformAdapter {
  start(): Promise<void>;
  stop(): Promise<void>;
}

/*
 * Web adapter wiring notes:
 *
 * This stub is intentionally shaped like the Telegram adapter so the app can
 * switch platforms by changing `platform: "web"` in config.yaml.
 *
 * A production version would:
 * - Accept POST /message with a user/session id and text body
 * - Load and trim per-session history
 * - Call ChatBot.reply(history)
 * - Return the assistant response as JSON
 * - Optionally expose webhook auth, CORS, and persistent history storage
 */
export class WebAdapter implements PlatformAdapter {
  private readonly app: Express;
  private server?: ReturnType<Express["listen"]>;

  constructor(private readonly port = Number(process.env.PORT ?? 3000)) {
    this.app = express();
    this.app.use(express.json());
    this.app.post("/message", (_req, res) => {
      res.status(501).json({
        error: "Web adapter is not implemented yet. Wire this endpoint to ChatBot.reply(history)."
      });
    });
  }

  async start(): Promise<void> {
    await new Promise<void>((resolve) => {
      this.server = this.app.listen(this.port, () => {
        console.info(`Web adapter stub listening on http://localhost:${this.port}`);
        resolve();
      });
    });
  }

  async stop(): Promise<void> {
    if (!this.server) {
      return;
    }

    await new Promise<void>((resolve, reject) => {
      this.server?.close((error?: Error) => {
        if (error) {
          reject(error);
          return;
        }
        resolve();
      });
    });
  }
}
