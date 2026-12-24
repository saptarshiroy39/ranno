import {
  IconBook,
  IconBox,
  IconCode,
  IconDeviceFloppy,
  IconDownload,
  IconFileText,
  IconHistory,
  IconLayoutGrid,
  IconMcp,
  IconSettings,
  IconTerminal2,
  IconThinkingHigh,
  IconUser,
} from "@tabler/icons-react";
import { llms, loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { createElement, type ComponentType } from "react";
import { docsRoute } from "./shared";

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

const icons: Record<string, ComponentType<{ className?: string }>> = {
  Book: IconBook,
  LayoutGrid: IconLayoutGrid,
  Download: IconDownload,
  Code: IconCode,
  Terminal2: IconTerminal2,
  ThinkingHigh: IconThinkingHigh,
  DeviceFloppy: IconDeviceFloppy,
  FileText: IconFileText,
  Settings: IconSettings,
  User: IconUser,
  History: IconHistory,
  Box: IconBox,
  Mcp: IconMcp,
};

export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  icon(icon) {
    if (!icon || !(icon in icons)) return undefined;
    return createElement(icons[icon], { className: "size-4" });
  },
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
