"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import Cursor from "./Cursor";

// Renders the portfolio's fixed nav and custom cursor everywhere except the
// embedded Sanity Studio, which brings its own full-screen UI.
export default function SiteChrome() {
  const pathname = usePathname();
  const isStudio = pathname.startsWith("/studio");

  // globals.css sets body{cursor:none} for the custom cursor — restore the
  // native cursor inside Studio where the custom one isn't rendered.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-studio", isStudio);
  }, [isStudio]);

  if (isStudio) return null;

  return (
    <>
      <Cursor />
      <Nav />
    </>
  );
}
