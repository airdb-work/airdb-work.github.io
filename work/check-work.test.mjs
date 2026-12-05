import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

for (const [path, lang, expected, link, defaultTask] of [
  ["index.html", "en", "One course.", 'href="/zh-cn/"', "Assess the surge direction"],
  ["zh-cn/index.html", "zh-CN", "也同向。", 'href="/"', "判断洪峰来向"],
]) test(`public page: ${lang}`, () => {
  const html = readFileSync(`dist/${path}`, "utf8");
  assert.ok(html.includes(`lang="${lang}"`));
  assert.match(html, /<h1 id="opening-title"[^>]*>/);
  assert.ok(html.includes(expected));
  assert.ok(html.includes('src="/ark-warning.webp"'));
  assert.equal((html.match(/data-chapter="[0-4]"/g) ?? []).length, 5);
  const scenes = Array.from(html.matchAll(/data-src="\/ark-([a-z]+)\.webp"/g), (match) => match[1]);
  assert.deepEqual(scenes, ["warning", "building", "boarding", "breaking", "renewal"]);
  assert.match(html, /class="start" href="#workspace"/);
  assert.ok(html.includes("<title>airdb work"));
  assert.ok(html.includes(">airdb <span>work</span>"));
  assert.ok(!/AirDB|Airdb/.test(html));
  assert.ok(html.includes(link));
  assert.match(html,/rel="canonical" href="https?:\/\//);
  assert.equal((html.match(/data-task="[0-2]"/g) ?? []).length, 3);
  const selected = html.match(/<button\b[^>]*\baria-pressed="true"[^>]*>.*?<\/button>/)?.[0];
  assert.ok(selected?.includes(defaultTask));
  assert.match(html, /<article id="task-0" data-panel>/);
  assert.equal((html.match(/<article\b[^>]*\bdata-panel(?:\s|>)/g) ?? []).length, 3);
  assert.ok(!/airdb\.com|mailto:|<form\b|type="password"/i.test(html));
});
test("legacy content and assets are not published", () => {
  assert.ok(existsSync("dist/work-mark.svg"));
  for (const path of ["about","blog","products","solutions","docs","social.webp","chat-on-whatsapp.png","CNAME"]) {
    assert.ok(!existsSync(`dist/${path}`), path);
  }
});

test("all five ark scenes are published as WebP", () => {
  for (const scene of ["warning", "building", "boarding", "breaking", "renewal"]) {
    const image = readFileSync(`dist/ark-${scene}.webp`);
    assert.equal(image.toString("ascii", 0, 4), "RIFF");
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
  }
});
