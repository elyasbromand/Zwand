import { UserButton } from "@clerk/nextjs";

interface HeaderProps {
  user: { fullName?: string | null; username?: string | null } | null;
}

export default function Header({ user }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-10 px-4 py-4 flex items-center justify-between border-b border-[#e8e2d9] safe-top"
      style={{ background: "var(--bg)" }}
    >
      <h1 className="font-display text-2xl text-ink-800 tracking-tight">
        Zwand
      </h1>
      <div className="flex items-center gap-3">
        <span className="text-xs text-ink-400 font-light hidden sm:block">
          {user?.fullName || user?.username}
        </span>
        <UserButton
          appearance={{
            variables: { colorPrimary: "#1a1714" },
          }}
        />
      </div>
    </header>
  );
}
