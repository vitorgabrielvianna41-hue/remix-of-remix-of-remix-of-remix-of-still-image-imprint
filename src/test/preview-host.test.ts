import { describe, expect, it } from "vitest";
import { isPreviewHost } from "@/lib/preview-host";

describe("Imported site preview safety", () => {
  it.each([
    "localhost",
    "id-preview--42fa7be7-6755-48e8-9f22-722752b70051.lovable.app",
    "id-preview-6--42fa7be7-6755-48e8-9f22-722752b70051.lovable.app",
    "id-preview-a123bc--42fa7be7-6755-48e8-9f22-722752b70051.lovable.app",
    "preview--seu-exu.lovable.app",
    "live--42fa7be7-6755-48e8-9f22-722752b70051.workspace.lovable.app",
  ])("uses test mode on preview %s", (host) => {
    expect(isPreviewHost(host)).toBe(true);
  });

  it.each([
    "seu-exu.lovable.app",
    "seu-exu-tem-nome.netlify.app",
    "project--42fa7be7-6755-48e8-9f22-722752b70051.lovable.app",
    "id-preview--fake.example.com",
    "id-preview--fake.lovable.app.example.com",
  ])("does not change public behaviour on %s", (host) => {
    expect(isPreviewHost(host)).toBe(false);
  });
});