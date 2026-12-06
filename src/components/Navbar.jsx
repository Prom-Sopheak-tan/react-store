import { formatMoney } from "../utils/format";

const STEPS = ["shop", "cart", "checkout"];

const STEP_LABELS = { shop: "Products", cart: "Cart", checkout: "Checkout" };

export default function Navbar({
  step,
  cartCount,
  subtotal,
  onNavigate,
  onGoCheckout,
}) {
  const activeIndex = STEPS.indexOf(step);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("shop")}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-black text-white shadow-md shadow-indigo-500/25">
            T
          </span>
          <span className="text-left">
            <span className="block text-base font-bold leading-tight tracking-tight text-slate-900">
              TechStore
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              React E-Commerce
            </span>
          </span>
        </button>

        {/* Step indicator */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Progress">
          {STEPS.map((s, i) => {
            const active = step === s;
            const done = activeIndex > i;
            return (
              <div key={s} className="flex items-center gap-1.5">
                <span
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-500/30"
                      : done
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {done ? "✓" : i + 1}. {STEP_LABELS[s]}
                </span>
                {i < STEPS.length - 1 && (
                  <span className="h-px w-5 bg-slate-200" />
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("cart")}
            className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
              step === "cart"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {formatMoney(subtotal)}
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white shadow">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onGoCheckout}
            className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:block"
          >
            Checkout
          </button>
        </div>
      </div>
    </header>
  );
}
