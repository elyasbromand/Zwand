"use client";

import Link from "next/link";

type NavItem = "home" | "compose" | "profile";

export default function BottomNav({ active }: { active: NavItem }) {
  const items = [
    {
      key: "home" as NavItem,
      href: "/",
      label: "Feed",
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" strokeLinejoin="round"/>
          <path d="M9 21V12h6v9" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      key: "compose" as NavItem,
      href: "/compose",
      label: "Write",
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" strokeLinecap="round"/>
        </svg>
      ),
      isPrimary: true,
    },
    {
      key: "profile" as NavItem,
      href: "/profile",
      label: "Me",
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 safe-bottom"
      style={{ background: "var(--bg-card)", borderTop: "1px solid #e8e2d9" }}>
      <div className="max-w-lg mx-auto flex items-center justify-around px-6 py-2">
        {items.map((item) => {
          const isActive = active === item.key;
          return (
            <Link
              key={item.key}
              href={item.href}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all"
              style={{
                color: isActive ? "var(--ink-primary)" : "var(--ink-muted)",
              }}
            >
              <span style={{ opacity: isActive ? 1 : 0.6 }}>{item.icon}</span>
              <span className="text-[10px] font-medium tracking-wide uppercase">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
