import { formatMoney } from "../utils/format";
import { SHIPPING_METHODS, FALLBACK_IMAGE } from "../data/products";

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">
        {label} <span className="text-rose-500">*</span>
      </label>
      {children}
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
          <span aria-hidden>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

export default function CheckoutPage({
  cart,
  subtotal,
  shippingFee,
  grandTotal,
  shippingMethodId,
  customer,
  errors,
  onShippingChange,
  onCustomerChange,
  onPlaceOrder,
  onBackToCart,
  onGoShop,
}) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            ជំហានទី ៣ • ការទូទាត់ និងព័ត៌មានអតិថិជន
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Checkout
          </h1>
        </div>

        <button
          type="button"
          onClick={onBackToCart}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
        >
          ← Back to Cart
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            Your cart is empty. Add items before checking out.
          </p>
          <button
            type="button"
            onClick={onGoShop}
            className="mt-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Go to Products
          </button>
        </div>
      ) : (
        <form
          onSubmit={onPlaceOrder}
          noValidate
          className="grid grid-cols-1 gap-8 lg:grid-cols-3"
        >
          <div className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 sm:p-7">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-sm text-indigo-700">
                  1
                </span>
                Customer Information
              </h2>
              <p className="mt-0.5 pl-9 text-xs text-slate-500">
                All fields are required.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:pl-9">
              <Field label="First Name" error={errors.firstName}>
                <input
                  type="text"
                  value={customer.firstName}
                  onChange={(e) => onCustomerChange("firstName", e.target.value)}
                  placeholder="Dara"
                  className={inputClass}
                />
              </Field>

              <Field label="Last Name" error={errors.lastName}>
                <input
                  type="text"
                  value={customer.lastName}
                  onChange={(e) => onCustomerChange("lastName", e.target.value)}
                  placeholder="Sok"
                  className={inputClass}
                />
              </Field>

              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => onCustomerChange("email", e.target.value)}
                  placeholder="dara.sok@example.com"
                  className={inputClass}
                />
              </Field>

              <Field label="Phone Number" error={errors.phone}>
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => onCustomerChange("phone", e.target.value)}
                  placeholder="012 345 678"
                  className={inputClass}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field label="Address" error={errors.address}>
                  <textarea
                    rows={3}
                    value={customer.address}
                    onChange={(e) => onCustomerChange("address", e.target.value)}
                    placeholder="Street, Sangkat, Khan, Phnom Penh"
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-sm text-indigo-700">
                  2
                </span>
                Shipping Method
              </h2>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:pl-9">
                {SHIPPING_METHODS.map((method) => {
                  const active = shippingMethodId === method.id;
                  return (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                        active
                          ? "border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-600"
                          : "border-slate-200 hover:border-indigo-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          checked={active}
                          onChange={() => onShippingChange(method.id)}
                          className="h-4 w-4 accent-indigo-600"
                        />
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {method.label}
                          </div>
                          <div className="text-xs text-slate-500">
                            Estimated {method.duration}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-slate-900">
                        {method.cost === 0 ? "Free" : formatMoney(method.cost)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

            <div className="mt-4 max-h-64 space-y-3 divide-y divide-slate-100 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 pt-3 first:pt-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-12 w-14 rounded-lg object-cover bg-slate-100"
                      />
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[11px] font-bold text-white shadow">
                        {item.qty}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {formatMoney(item.price)} each
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {formatMoney(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-slate-900">
                  {formatMoney(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <span>Grand Total</span>
                <span className="text-indigo-700">{formatMoney(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700 active:scale-[0.99]"
            >
              Place Order 🎉
            </button>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              🔒 Demo checkout — no real payment is processed.
            </p>
          </aside>
        </form>
      )}
    </section>
  );
}
