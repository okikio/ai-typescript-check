import { assertEquals, assertStringIncludes } from "jsr:@std/assert@^1.0.14";
import { renderApiReference } from "../api-reference.ts";

Deno.test("renderApiReference points Scalar at the OpenAPI document", () => {
  const page = renderApiReference({
    title: "Example API",
    specUrl: "/openapi.json",
  });

  assertStringIncludes(page, "Scalar.createApiReference");
  assertStringIncludes(page, '"url":"/openapi.json"');
  assertStringIncludes(page, "<title>Example API</title>");
});

Deno.test("renderApiReference escapes untrusted page titles", () => {
  const page = renderApiReference({
    title: "</title><script>alert(1)</script>",
    specUrl: "/openapi.json",
  });

  assertEquals(page.includes("</title><script>alert(1)</script>"), false);
  assertStringIncludes(page, "&lt;/title&gt;&lt;script&gt;alert(1)&lt;/script&gt;");
});
