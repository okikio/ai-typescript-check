import {
  ColorScheme,
  fromMarkdown,
  GithubMarkdownFlavor,
  html,
  path,
  toHast,
  toHtml,
  transformerTwoslash,
  unified,
  withHtmlInMarkdown,
  withShiki,
} from "../deps.ts";

const { dirname, fromFileUrl, join } = path;
const __dirname = dirname(fromFileUrl(import.meta.url));

html.use(ColorScheme("dark"));

export async function getDocs() {
  const markdown = await Deno.readTextFile(
    join(__dirname, "../README.md"),
  );

  const file = await unified()
    // Markdown string -> MDAST
    .use(fromMarkdown)
    .use(GithubMarkdownFlavor)

    // MDAST -> HAST
    .use(toHast, {
      allowDangerousHtml: true,
    })

    // Parse embedded Markdown HTML into normal HAST nodes.
    .use(withHtmlInMarkdown)

    // Highlight HAST code blocks with modern Shiki.
    .use(withShiki, {
      theme: "github-dark",
      transformers: [
        transformerTwoslash({
          explicitTrigger: true,
        }),
      ],
    })

    // HAST -> HTML string
    .use(toHtml)
    .process(markdown);

  return (
    await html({
      lang: "en",
      title: "Intro. - TypeScript Code Analyzer API",
      meta: {
        description:
          "The REST API accepts a JSON and Form Data body with the following properties: code, extension, and options.",
      },
      links: [
        {
          rel: "mask-icon",
          href: "/favicon/favicon.svg",
          color: "#ffffff",
        },
        {
          rel: "stylesheet",
          href: "https://unpkg.com/sakura.css/css/normalize.css",
          type: "text/css",
        },
        {
          rel: "stylesheet",
          href: "https://unpkg.com/sakura.css/css/sakura-vader.css",
          type: "text/css",
        },
        {
          rel: "stylesheet",
          href: "./static/style.css",
          type: "text/css",
        },
      ],
      body: String(file),
    })
  ).body;
}