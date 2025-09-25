import { serve } from "bun";

serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);

    // Default serve index.html
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(Bun.file("public/index.html"));
    }

    // Serve static assets (css, js, images)
    try {
      return new Response(Bun.file("public" + url.pathname));
    } catch {
      return new Response("404 Not Found", { status: 404 });
    }
  },
});

console.log("✅ HOMESTAY DE76A running at http://localhost:3000");
