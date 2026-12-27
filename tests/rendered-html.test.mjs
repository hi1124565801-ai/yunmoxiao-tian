import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
      redirect: "manual",
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the academic homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /Yunmoxiao Tian/);
  assert.match(html, /田云墨筱/);
  assert.match(html, /Peking University/);
  assert.match(html, /easily distracted by a good story/);
  assert.match(html, /little worlds that exist alongside my own/);
  assert.match(html.replace(/<[^>]+>/g, ""), /turn my curiosities into research projects/);
  assert.match(html, /href="\/photography"[^>]*>take photographs<\/a>/);
  assert.match(html, /href="\/research"[^>]*>research projects<\/a>/);
  assert.match(html, /Tian Yunmoxiao/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /ProfilePage/);
  assert.match(html, /https:\/\/hi1124565801-ai\.github\.io\/yunmoxiao-tian\//);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /name="robots"/);
  assert.match(html, /href="\/research"/);
  assert.match(html, /href="\/media"/);
  assert.match(html, /href="\/literary-mapping"/);
  assert.match(html, /href="\/files\/Yunmoxiao-Tian-CV.pdf"/);
  assert.doesNotMatch(html, /EN \/ 中文/);
});

test("serves the sitemap, robots helper, and noindex 404", async () => {
  const sitemap = await render("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const sitemapXml = await sitemap.text();
  assert.match(
    sitemapXml,
    /https:\/\/hi1124565801-ai\.github\.io\/yunmoxiao-tian\/research\//,
  );
  assert.doesNotMatch(sitemapXml, /localhost|chatgpt\.site|about|projects/);

  const robots = await render("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(
    await robots.text(),
    /Sitemap: https:\/\/hi1124565801-ai\.github\.io\/yunmoxiao-tian\/sitemap\.xml/,
  );

  const missing = await render("/this-page-does-not-exist");
  assert.equal(missing.status, 404);
  const missingHtml = await missing.text();
  assert.match(missingHtml, /noindex/);
  assert.match(missingHtml, /follow/);
});

test("renders the research list without project-detail links", async () => {
  const response = await render("/research");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /Organized Variation: Replication and Customer-Created Experiences/);
  assert.match(html, /Accepted · Oral Presentation/);
  assert.match(html, /XXI ISA World Congress of Sociology/);
  assert.match(html, /Same Format, Changing Relationships: Organizational Replication in a Chinese Bar Chain/);
  assert.match(html, /China–Africa Fashion Power/);
  assert.match(html, /Cross-Cultural Adaptation/);
  assert.doesNotMatch(html, /View Project|Read More/);
});

test("keeps compatibility redirects for retired routes", async () => {
  const about = await render("/about");
  const projects = await render("/projects");
  assert.ok([301, 302, 307, 308].includes(about.status));
  assert.equal(new URL(about.headers.get("location")).pathname, "/");
  assert.ok([301, 302, 307, 308].includes(projects.status));
  assert.equal(new URL(projects.headers.get("location")).pathname, "/literary-mapping");
});
