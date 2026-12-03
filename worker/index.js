// Cloudflare Worker for mikeysihub.com.
//
// The website and the admin page are static files served straight from ./dist.
// This script only runs for /oauth/* (`run_worker_first` in wrangler.jsonc),
// where it handles "Sign in with GitHub" for mikeysihub.com/admin/.
import cmsAuth from "./cms-auth.js";

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/oauth/")) {
      // /oauth/auth → /auth, /oauth/callback → /callback
      url.pathname = url.pathname.slice("/oauth".length);
      return cmsAuth.fetch(new Request(url, request), env);
    }
    return env.ASSETS.fetch(request);
  },
};
