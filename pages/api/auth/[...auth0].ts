import { handleAuth } from "@auth0/nextjs-auth0";
import type { NextApiHandler, NextApiResponse } from "next";

const REQUIRED_ENV_VARS = [
  "AUTH0_SECRET",
  "AUTH0_BASE_URL",
  "AUTH0_ISSUER_BASE_URL",
  "AUTH0_CLIENT_ID",
  "AUTH0_CLIENT_SECRET",
];

const SETUP_HINT =
  "See the 'Setting up Auth0' section of the README, then restart the dev server (Next.js only reads .env.local at startup).";

function findConfigProblems(): string[] {
  const problems: string[] = [];

  const missing = REQUIRED_ENV_VARS.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    problems.push(`Missing environment variables: ${missing.join(", ")}`);
  }

  const issuer = process.env.AUTH0_ISSUER_BASE_URL;
  if (issuer) {
    if (issuer.includes("YOUR_TENANT")) {
      problems.push(
        "AUTH0_ISSUER_BASE_URL still has the placeholder value from .env.example. Set it to https:// followed by your Auth0 Domain."
      );
    } else if (!issuer.startsWith("https://")) {
      problems.push("AUTH0_ISSUER_BASE_URL must start with https://");
    }
  }

  return problems;
}

function sendError(res: NextApiResponse, lines: string[]) {
  // Plain text instead of a thrown error: in dev, a thrown error here makes
  // Next.js render its "missing required error components, refreshing..."
  // page, which polls this URL forever and hides the real cause.
  res.status(500);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(["Auth0 login is not configured correctly.", "", ...lines, "", SETUP_HINT].join("\n"));
}

let authHandler: NextApiHandler | undefined;

const handler: NextApiHandler = async (req, res) => {
  const problems = findConfigProblems();
  if (problems.length > 0) {
    console.error(`[auth] ${problems.join("; ")}`);
    return sendError(res, problems);
  }

  authHandler ??= handleAuth({
    onError(_req, res, error) {
      console.error("[auth]", error);
      const cause = error.cause?.message ?? error.message;
      sendError(res, [cause]);
    },
  });

  return authHandler(req, res);
};

export default handler;
