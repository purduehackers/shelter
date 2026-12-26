import type { APIRoute } from "astro";
import { listProjects } from "../lib/projects";

export const GET: APIRoute = async ({ site }) => {
  try {
    const projects = await listProjects();
    const paths = ["/", ...projects.map(({ id }) => `/project/${encodeURIComponent(id)}`)];
    const urls = paths.map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`);
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`, { headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    } });
  } catch {
    return new Response("Project list unavailable", {
      status: 503, headers: { "Cache-Control": "no-store" },
    });
  }
};
