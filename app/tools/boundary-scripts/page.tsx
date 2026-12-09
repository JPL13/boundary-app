import type { Metadata } from "next";
import BoundaryScriptsTool from "./tool";

export const metadata: Metadata = {
  title: "Boundary Scripts | Boundary Check",
  description: "Draft and edit calm, clear boundary responses. Your scenario stays in your browser.",
};

export default function BoundaryScriptsPage() {
  return <BoundaryScriptsTool />;
}
