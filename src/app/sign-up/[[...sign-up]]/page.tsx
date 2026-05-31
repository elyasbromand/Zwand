import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center px-4"
      style={{ background: "var(--bg)" }}
    >
      <div className="mb-8 text-center">
        <h1 className="font-display text-4xl text-ink-800 mb-2">Zwand</h1>
        <p className="text-ink-400 text-sm font-light">your personal space</p>
      </div>
      <SignUp
        appearance={{
          variables: {
            colorPrimary: "#1a1714",
            colorBackground: "#fdfcf8",
            colorInputBackground: "#f4ede0",
            colorText: "#1a1714",
            colorTextSecondary: "#6b6560",
            borderRadius: "12px",
            fontFamily: "DM Sans, system-ui, sans-serif",
          },
          elements: {
            card: "shadow-none border border-[#e8e2d9]",
            headerTitle: "font-display text-2xl",
          },
        }}
      />
    </div>
  );
}
