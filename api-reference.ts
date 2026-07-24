import { undent } from "./deps.ts"

export interface ApiReferenceOptions {
  title?: string;
  specUrl: string;
  theme?: "alternate" | "default" | "moon" | "purple" | "solarized";
  layout?: "classic" | "modern";
  defaultHttpClient?: {
    targetKey: string;
    clientKey: string;
  };
}

const SCALAR_CDN_URL = "https://cdn.jsdelivr.net/npm/@scalar/api-reference";

export function renderApiReference({
  title = "API Reference",
  specUrl,
  theme = "default",
  layout = "modern",
  defaultHttpClient = { targetKey: "shell", clientKey: "curl" },
}: ApiReferenceOptions): string {
  const configuration = JSON.stringify({
    url: specUrl,
    theme,
    layout,
    defaultHttpClient,
    hideClientButton: false,
    withDefaultFonts: true,
  }).replaceAll("<", "\\u003c");

  return undent`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Interactive API reference powered by Scalar." />
        <title>${escapeHtml(title)}</title>
      </head>
      <body>
        <div id="app"></div>
        <script src="${SCALAR_CDN_URL}"></script>
        <script>
          Scalar.createApiReference("#app", ${configuration});
        </script>
      </body>
    </html>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
