import { onRequestGet as handleAuth } from "../functions/api/auth.js";
import { onRequestGet as handleCallback } from "../functions/api/callback.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/auth") {
      return handleAuth({ request, env, ctx });
    }

    if (url.pathname === "/api/callback") {
      return handleCallback({ request, env, ctx });
    }

    return env.ASSETS.fetch(request);
  },
};