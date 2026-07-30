import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { GridBackground } from "./GridBackground";
import { CustomCursor } from "./CustomCursor";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col relative">
      <GridBackground />
      <CustomCursor />
      <Navbar />
      <main className="flex-1 pt-24 md:pt-32 pb-16">
        {children}
      </main>
    </div>
  );
}