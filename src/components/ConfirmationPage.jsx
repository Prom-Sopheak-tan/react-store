import { formatMoney } from "../utils/format";
import { FALLBACK_IMAGE } from "../data/products";

function InfoRow({ label, children }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-0.5 text-sm font-semibold text-slate-900">{children}</div>
    </div>
  );
}

export default function ConfirmationPage({ order, onStartNewOrder }) {
  return (
    <section className="animate-fade-in mx-auto max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Success header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-8 text-center text-white sm:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-3xl backdrop-blur">
            ✓
          </div>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
            {order.message}
          </h1>
          <p className="mt-1 text-sm text-emerald-50">
            Order ID:{" "}
            <span className="font-bold text-white">{order.orderId}</span> •{" "}
            {order.orderDate}
          </p>
          <span className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
            Status: {order.status}
          </span>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <InfoRow label="Customer Name">{order.customerName}</InfoRow>
            <InfoRow label="Contact">
              <span className="font-normal text-slate-700">
                {order.email} • {order.phone}
              </span>
            </InfoRow>
            <div className="sm:col-span-2">
              <InfoRow label="Shipping Address & Method">
                <span className="font-normal text-slate-700">
                  {order.address} ({order.shippingMethod.label},{" "}
                  {order.shippingMethod.duration})
                </span>
              </InfoRow>
            </div>
          </div>

          <h2 className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-500">
            Ordered Products
          </h2>
          <div className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 p-3.5 sm:px-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-12 w-14 rounded-lg object-cover bg-slate-100"
                  />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.qty} × {formatMoney(item.price)}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {formatMoney(item.price * item.qty)}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>{formatMoney(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Shipping</span>
              <span>{formatMoney(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-extrabold text-slate-900">
              <span>Total Amount</span>
              <span>{formatMoney(order.totalAmount)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartNewOrder}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700"
          >
            Place Another Order
          </button>
        </div>
      </div>
    </section>
  );
}
