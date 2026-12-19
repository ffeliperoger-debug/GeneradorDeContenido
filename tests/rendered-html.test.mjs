import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("la interfaz usa la marca y el idioma correctos", async () => {
  const [page, dashboard, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/dashboard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(page, /getChatGPTUser/);
  assert.match(dashboard, /Generador/);
  assert.match(dashboard, /Crear oferta rápida/);
  assert.match(layout, /lang="es"/);
  assert.doesNotMatch(page, /codex-preview|SkeletonPreview/);
});

test("el esquema aplica separación por empresa a las entidades operativas", async () => {
  const schema = await readFile(new URL("../db/schema.ts", import.meta.url), "utf8");
  for (const table of ["business_members", "media_files", "content_calendars", "publication_jobs", "audit_logs"]) {
    assert.match(schema, new RegExp(`sqliteTable\\(\\"${table}\\"`));
  }
  assert.match(schema, /businessId:text\("business_id"\)/);
  assert.doesNotMatch(schema, /\bany\b/);
});
