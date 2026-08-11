export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div>
            <span className="font-display text-[19px] text-ink">
              Patch
            </span>
            <p className="mt-4 text-[13px] text-ink-faint max-w-xs leading-relaxed">
              A modular desk switchboard for status, focus, and your smart
              home. Designed to simplify.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-[13px]">
            <div>
              <p className="font-mono-label text-[10px] text-ink-faint mb-3">Product</p>
              <ul className="space-y-2 text-ink-dim">
                <li><a href="#features" className="hover:text-amber transition-colors">Features</a></li>
                <li><a href="#specs" className="hover:text-amber transition-colors">Specs</a></li>
                <li><a href="#buy" className="hover:text-amber transition-colors">Pre-order</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono-label text-[10px] text-ink-faint mb-3">Developers</p>
              <ul className="space-y-2 text-ink-dim">
                <li><a href="#" className="hover:text-amber transition-colors">API docs</a></li>
                <li><a href="#" className="hover:text-amber transition-colors">Firmware (GitHub)</a></li>
                <li><a href="#" className="hover:text-amber transition-colors">SDKs</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono-label text-[10px] text-ink-faint mb-3">Company</p>
              <ul className="space-y-2 text-ink-dim">
                <li><a href="#" className="hover:text-amber transition-colors">About</a></li>
                <li><a href="#" className="hover:text-amber transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-amber transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline mt-12 mb-6" />

        <div className="flex flex-col sm:flex-row justify-between gap-4 text-[12px] text-ink-faint">
          <span>© 2026 PATCH. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-ink-dim transition-colors">Privacy</a>
            <a href="#" className="hover:text-ink-dim transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
