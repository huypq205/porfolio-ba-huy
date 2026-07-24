export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] mt-32">
      <div className="container-page py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="font-display font-semibold text-sm">Phạm Quang Huy</p>
          <p className="text-sm text-[var(--ink-faint)] mt-0.5">
            Fresher Business Analyst · Hà Nội
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--ink-soft)] font-mono-tag">
          <a href="mailto:huypq205@gmail.com" className="hover:text-[var(--primary)]">
            huypq205@gmail.com
          </a>
          <a href="tel:0947711898" className="hover:text-[var(--primary)]">
            0947 711 898
          </a>
        </div>
      </div>
    </footer>
  );
}
