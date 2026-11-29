import type { Metadata } from "next";
import "./landing.css";
import { Marketing } from "@/components/marketing";

export const metadata: Metadata = {
  title: { absolute: "Lattice — Every answer. Accounted for." },
  description:
    "Build AI customer support grounded in your knowledge. Inspect the evidence, correct wrong answers, and test changes before they go live.",
  openGraph: {
    title: "Lattice — Every answer. Accounted for.",
    description:
      "Build AI customer support grounded in your knowledge. Inspect the evidence, correct wrong answers, and test changes before they go live.",
  },
};

export default function HomePage() {
  return <Marketing />;
}
