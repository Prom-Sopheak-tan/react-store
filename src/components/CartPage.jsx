import { formatMoney } from "../utils/format";
import { FALLBACK_IMAGE } from "../data/products";

function CartItemRow({ item, onUpdateQty, onRemove }) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-20 w-24 shrink-0 rounded-xl object-cover bg-slate-100"
        />
        <div>
          <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
          <p className="text-xs text-slate-500">{item.specs}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {formatMoney(item.price)} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50">
          <button
            type="button"
            onClick={() => onUpdateQty(item.id, -1)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="px-3.5 py-1.5 text-base font-bold text-slate-700 transition hover:bg-slate-200"
          >
            −
          </button>
          <span className="min-w-[2.5rem] text-center text-sm font-bold text-slate-900">
            {item.qty}
          </span>
          <button
            type="button"
            onClick={() => onUpdateQty(item.id, 1)}
            aria-label={`Increase quantity of ${item.name}`}
            className="px-3.5 py-1.5 text-base font-bold text-slate-700 transition hover:bg-slate-200"
          >
            +
          </button>
        </div>

        <div className="min-w-[5.5rem] text-right text-base font-extrabold text-slate-900">
          {formatMoney(item.price * item.qty)}
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name}`}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function CartPage({
  cart,
  totalItemsInCart,
  subtotal,
  shippingFee,
  grandTotal,
  selectedShipping,
  onUpdateQty,
  onRemove,
  onContinueShopping,
  onGoCheckout,
}) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            ជំហានទី ២ • កន្ត្រកទំនិញ
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Your Shopping Cart
          </h1>
        </div>

        <button
          type="button"
          onClick={onContinueShopping}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          ← Continue Shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="animate-fade-in rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-4xl">
            🛒
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            Your cart is empty
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Add products from the catalog to see them here.
          </p>
          <button
            type="button"
            onClick={onContinueShopping}
            className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQty={onUpdateQty}
                onRemove={onRemove}
              />
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-slate-900">Cart Summary</h2>

            <div className="mt-4 space-y-3 border-b border-slate-200 pb-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({totalItemsInCart} items)</span>
                <span className="font-semibold text-slate-900">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-semibold text-slate-900">
                  {formatMoney(shippingFee)}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-base font-bold text-slate-900">
                Grand Total
              </span>
              <span className="text-2xl font-extrabold text-indigo-700">
                {formatMoney(grandTotal)}
              </span>
            </div>

            <p className="mt-1 text-right text-xs text-slate-500">
              via {selectedShipping.label}
            </p>

            <button
              type="button"
              onClick={onGoCheckout}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700 active:scale-[0.99]"
            >
              Proceed to Checkout →
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
