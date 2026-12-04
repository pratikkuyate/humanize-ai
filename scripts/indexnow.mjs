import { useCases } from "../lib/useCases.js";
import { aiModels } from "../lib/aiModels.js";
import { languages } from "../lib/languages.js";
import { detectorPages } from "../lib/detectorPages.js";
import { posts } from "../lib/posts/index.js";

const HOST = "simplyhumanize.com";
const KEY = "c582fa0fc6164535be121b054a3b0ab8"; // matches public/<KEY>.txt
const BASE = `https://${HOST}`;

const staticPaths = [
  "/",
  "/pricing",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/use-cases",
  "/tools",
  "/tools/ai-content-detector",
  "/tools/claude-watermark-remover",
  "/tools/em-dash-remover",
  "/tools/invisible-character-remover",
  "/blog",
];

const urlList = [
  ...staticPaths,
  ...useCases.map((uc) => `/ai-humanizer-for/${uc.slug}`),
  ...aiModels.map((m) => m.urlPath),
  ...languages.map((l) => `/${l.slug}`),
  ...detectorPages.map((d) => d.path),
  ...posts.map((p) => `/blog/${p.slug}`),
].map((p) => `${BASE}${p}`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${BASE}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`Submitted ${urlList.length} URLs → ${res.status} ${res.statusText}`);
const text = await res.text();
if (text) console.log(text);
