import { ChevronRight, Infinity } from "lucide-react";
import Link from "next/link";
import { MENUS } from "@/constants";

export function LeftNav() {
  return (
    <aside className="border-b border-sidebar-border bg-sidebar p-4 text-sidebar-foreground lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:py-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-base font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none"
      >
        <Infinity />
        Infinite Scroll
      </Link>
      <nav className="mt-8 space-y-4">
        {MENUS.map((menu) => (
          <details key={menu.id} className="group" open>
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-2 py-2 text-xs font-medium text-sidebar-foreground/65 transition-colors hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              {menu.name}
              <ChevronRight
                aria-hidden
                className="size-3.5 group-open:rotate-90 motion-safe:transition-transform"
              />
            </summary>
            <ul className="mt-1 ml-2 space-y-1 border-l border-sidebar-border pl-2 text-sm">
              {menu.subMenus.map((item) => (
                <li
                  key={item.id}
                  className="rounded-md px-3 py-2 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  {item.name}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </nav>
    </aside>
  );
}
