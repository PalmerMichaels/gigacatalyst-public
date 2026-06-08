import { createServer as createHttpServer, type IncomingMessage, type ServerResponse } from "node:http";
import { pathToFileURL } from "node:url";
import { buildDemoState } from "./recommendation.js";
import { renderDashboard } from "./dashboard.js";
import { featureFlags, users } from "./data/seed.js";
import type { DemoState, FeedbackRecord, FeedbackSentiment, MockIntegrationPacket } from "./types.js";

const runtimeFeedback: FeedbackRecord[] = [];

export function createDemoServer() {
  return createHttpServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? "/", "http://localhost");

      if (request.method === "GET" && url.pathname === "/") {
        sendHtml(response, renderDashboard());
        return;
      }

      if (request.method === "GET" && url.pathname === "/api/state") {
        sendJson(response, 200, buildDemoState(runtimeFeedback));
        return;
      }

      if (request.method === "POST" && url.pathname === "/api/feedback") {
        const feedback = await createFeedbackRecord(request);
        runtimeFeedback.push(feedback);
        sendJson(response, 201, buildDemoState(runtimeFeedback));
        return;
      }

      if (request.method === "GET" && url.pathname.startsWith("/mock/")) {
        const packet = findMockPacket(url.pathname, buildDemoState(runtimeFeedback));
        if (!packet) {
          sendJson(response, 404, { error: "Unknown mock endpoint." });
          return;
        }

        sendJson(response, 200, packet);
        return;
      }

      sendJson(response, 404, { error: "Not found." });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected server error.";
      sendJson(response, 400, { error: message });
    }
  });
}

async function createFeedbackRecord(request: IncomingMessage): Promise<FeedbackRecord> {
  const body = await readJsonBody(request);
  const userId = String(body.userId ?? "");
  const variantId = String(body.variantId ?? "");
  const rating = Number(body.rating);
  const comment = String(body.comment ?? "Synthetic local feedback.");

  if (!users.some((user) => user.id === userId)) {
    throw new Error("Unknown synthetic user.");
  }

  const allVariants = featureFlags.flatMap((flag) => flag.variants);
  if (!allVariants.some((variant) => variant.id === variantId)) {
    throw new Error("Unknown UI variant.");
  }

  if (![1, 2, 3, 4, 5].includes(rating)) {
    throw new Error("Rating must be an integer from 1 to 5.");
  }

  return {
    id: `runtime-feedback-${runtimeFeedback.length + 1}`,
    userId,
    variantId,
    rating: rating as FeedbackRecord["rating"],
    sentiment: sentimentForRating(rating),
    comment,
    createdAt: new Date().toISOString()
  };
}

function findMockPacket(pathname: string, state: DemoState): MockIntegrationPacket | undefined {
  return state.integrations.find((packet) => packet.endpoint === pathname);
}

function sentimentForRating(rating: number): FeedbackSentiment {
  if (rating >= 4) {
    return "positive";
  }

  if (rating === 3) {
    return "neutral";
  }

  return "negative";
}

function readJsonBody(request: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk: string) => {
      body += chunk;
      if (body.length > 20_000) {
        reject(new Error("Request body is too large for the local demo."));
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? (JSON.parse(body) as Record<string, unknown>) : {});
      } catch {
        reject(new Error("Request body must be valid JSON."));
      }
    });
    request.on("error", reject);
  });
}

function sendHtml(response: ServerResponse, html: string): void {
  response.writeHead(200, {
    "content-type": "text/html; charset=utf-8",
    "cache-control": "no-store"
  });
  response.end(html);
}

function sendJson(response: ServerResponse, statusCode: number, payload: unknown): void {
  response.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  response.end(JSON.stringify(payload, null, 2));
}

const isDirectRun = process.argv[1] ? import.meta.url === pathToFileURL(process.argv[1]).href : false;
if (isDirectRun) {
  const port = Number.parseInt(process.env.PORT ?? "4173", 10);
  createDemoServer().listen(port, () => {
    console.log(`Adaptive UI Lab running at http://localhost:${port}`);
  });
}
