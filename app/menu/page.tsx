import type { Metadata } from "next";
import SundayBookMenu from "@/components/SundayBookMenu";

export const metadata: Metadata = {
  title: "Menu | Sunday Roast Palmerston North",
  description: "Full Sunday roast menu. Starters, slow-roasted mains, sides and desserts. Served every Sunday from 11:30am at 112 Broadway Avenue.",
};

export default function MenuPage() {
  return <SundayBookMenu />;
}
