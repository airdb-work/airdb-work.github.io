import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

for (const [path, lang, expected, link] of [
  ["index.html", "en", "Get work done.", 'href="/zh-cn/"'],
  ["zh-cn/index.html", "zh-CN", "把事做完。", 'href="/"'],
]) test(`public page: ${lang}`, () => {
  const html = readFileSync(`dist-work/${path}`, "utf8");
  assert.ok(html.includes(`lang="${lang}"`));
  assert.ok(html.includes(expected));
  assert.ok(html.includes("<title>airdb work"));
  assert.ok(html.includes(">airdb <span>work</span>"));
  assert.ok(!/AirDB|Airdb/.test(html));
  assert.ok(html.includes(link));
  assert.match(html,/rel="canonical" href="https?:\/\//);
  assert.equal((html.match(/data-task="[0-2]"/g) ?? []).length, 3);
  assert.equal((html.match(/<article\b[^>]*\bdata-panel(?:\s|>)/g) ?? []).length, 3);
  assert.ok(!/airdb\.com|mailto:|<form\b|type="password"/i.test(html));
});
test("legacy content and assets are not published", () => {
  assert.ok(existsSync("dist-work/work-mark.svg"));
  for (const path of ["about","blog","products","solutions","docs","social.webp","chat-on-whatsapp.png","CNAME"]) {
    assert.ok(!existsSync(`dist-work/${path}`), path);
  }
});
