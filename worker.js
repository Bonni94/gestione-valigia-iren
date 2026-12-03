import { onRequestPost as loginPost } from "./functions/api/login.js";
import { onRequestGet as stateGet, onRequestPut as statePut } from "./functions/api/state.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const context = { request, env, params: {}, waitUntil: promise => ctx.waitUntil(promise) };
    if (url.pathname === "/api/login") {
      if (request.method === "POST") return loginPost(context);
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
    }
    if (url.pathname === "/api/state") {
      if (request.method === "GET") return stateGet(context);
      if (request.method === "PUT") return statePut(context);
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, PUT" } });
    }
    return env.ASSETS.fetch(request);
  }
};
