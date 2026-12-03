import type { Metadata } from "next";
import { DocPage } from "@/app/docs/_page/DocPage";
import { InstallationCards } from "./InstallationCards";
import { InstallationFromReadme } from "./InstallationFromReadme";

export const metadata: Metadata = { title: { absolute: "Installation · SireUI" } };

export default function Installation() {
  return (
    <DocPage
      href="/docs/installation"
      title="Installation"
      description="Install and configure SireUI for Next.js."
    >
      <InstallationCards />
      <InstallationFromReadme />
    </DocPage>
  );
}
