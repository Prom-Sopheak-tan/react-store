import { formatMoney } from "../utils/format";
import { FALLBACK_IMAGE } from "../data/products";

const BADGE_STYLES = {
  amber: "bg-amber-100 text-amber-800",
  sky: "bg-sky-100 text-sky-800",
  violet: "bg-violet-100 text-violet-800",
  emerald: "bg-emerald-100 text-emerald-800",
};

export default function ProductCard({ product, inCartQty, onAdd }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm ${
            BADGE_STYLES[product.badgeColor] || "bg-slate-100 text-slate-700"
          }`}
        >
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
          {product.category}
        </span>

        <div className="mt-1.5 flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            {product.name}
          </h2>
          <span className="text-lg font-extrabold text-slate-900">
            {formatMoney(product.price)}
          </span>
        </div>

        <p className="mt-0.5 text-xs font-medium text-slate-500">
          {product.specs}
        </p>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        <button
          type="button"
          onClick={() => onAdd(product)}
          className={`mt-5 w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] ${
            inCartQty > 0
              ? "bg-emerald-600 shadow-emerald-500/25 hover:bg-emerald-700"
              : "bg-gradient-to-r from-indigo-600 to-violet-600 shadow-indigo-500/25 hover:from-indigo-700 hover:to-violet-700"
          }`}
        >
          {inCartQty > 0
            ? `Add More (${inCartQty} in cart)`
            : "Add to Cart"}
          <span aria-hidden> 🛒</span>
        </button>
      </div>
    </article>
  );
}
