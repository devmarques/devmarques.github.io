import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--rule-strong)] py-6">
      <div className="shell flex flex-col gap-2 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] md:flex-row md:items-center md:justify-between">
        <p>
          © {year} · {profile.fullName}
        </p>
        <p>Documento gerado para recrutamento · {profile.location}</p>
      </div>
    </footer>
  );
}
