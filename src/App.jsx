import { useState } from "react";
import { PRODUCTS, SHIPPING_METHODS } from "./data/products";
import { formatMoney, formatOrderDate } from "./utils/format";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import ConfirmationPage from "./components/ConfirmationPage";

const EMPTY_CUSTOMER = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function App() {
  const [step, setStep] = useState("shop");
  const [cart, setCart] = useState([]);
  const [shippingMethodId, setShippingMethodId] = useState("free");
  const [customer, setCustomer] = useState(EMPTY_CUSTOMER);
  const [errors, setErrors] = useState({});
  const [orderSummary, setOrderSummary] = useState(null);

  const totalItemsInCart = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const selectedShipping =
    SHIPPING_METHODS.find((m) => m.id === shippingMethodId) ??
    SHIPPING_METHODS[0];
  const shippingFee = cart.length > 0 ? selectedShipping.cost : 0;
  const grandTotal = subtotal + shippingFee;

  const goCheckout = () => setStep(cart.length > 0 ? "checkout" : "cart");

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCustomerChange = (field, value) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateCheckout = () => {
    const next = {};
    if (!customer.firstName.trim()) next.firstName = "First name is required.";
    if (!customer.lastName.trim()) next.lastName = "Last name is required.";
    if (!customer.email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(customer.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!customer.phone.trim()) next.phone = "Phone number is required.";
    if (!customer.address.trim()) next.address = "Address is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0 || !validateCheckout()) return;

    setOrderSummary({
      message: "Order Placed Successfully!",
      orderId: "ORD-0001",
      customerName: `${customer.firstName.trim()} ${customer.lastName.trim()}`,
      email: customer.email.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      shippingMethod: selectedShipping,
      orderDate: formatOrderDate(),
      items: cart.map((item) => ({ ...item })),
      subtotal,
      shippingFee,
      totalAmount: grandTotal,
      status: "Pending",
    });

    setCart([]);
    setStep("confirmation");
  };

  const handleStartNewOrder = () => {
    setCustomer(EMPTY_CUSTOMER);
    setErrors({});
    setShippingMethodId("free");
    setOrderSummary(null);
    setStep("shop");
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        step={step}
        cartCount={totalItemsInCart}
        subtotal={subtotal}
        onNavigate={setStep}
        onGoCheckout={goCheckout}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {step === "shop" && (
          <section>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold text-indigo-600">
                  ជំហានទី ១ • ជ្រើសរើសផលិតផល
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Featured Products
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Select products and add them to your cart to get started.
                </p>
              </div>

              {totalItemsInCart > 0 && (
                <button
                  type="button"
                  onClick={() => setStep("cart")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700"
                >
                  View Cart ({totalItemsInCart}) • {formatMoney(subtotal)} →
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCTS.map((product) => {
                const inCart = cart.find((item) => item.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    inCartQty={inCart?.qty ?? 0}
                    onAdd={handleAddToCart}
                  />
                );
              })}
            </div>
          </section>
        )}

        {step === "cart" && (
          <CartPage
            cart={cart}
            totalItemsInCart={totalItemsInCart}
            subtotal={subtotal}
            shippingFee={shippingFee}
            grandTotal={grandTotal}
            selectedShipping={selectedShipping}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onContinueShopping={() => setStep("shop")}
            onGoCheckout={goCheckout}
          />
        )}

        {step === "checkout" && (
          <CheckoutPage
            cart={cart}
            subtotal={subtotal}
            shippingFee={shippingFee}
            grandTotal={grandTotal}
            selectedShipping={selectedShipping}
            shippingMethodId={shippingMethodId}
            customer={customer}
            errors={errors}
            onShippingChange={setShippingMethodId}
            onCustomerChange={handleCustomerChange}
            onPlaceOrder={handlePlaceOrder}
            onBackToCart={() => setStep("cart")}
            onGoShop={() => setStep("shop")}
          />
        )}

        {step === "confirmation" && orderSummary && (
          <ConfirmationPage
            order={orderSummary}
            onStartNewOrder={handleStartNewOrder}
          />
        )}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:px-6">
          <div>
            <span className="font-bold text-slate-900">TechStore</span> • React
            E-Commerce Demo
          </div>
          <div className="text-xs text-slate-500">
            Shopping Cart, Checkout & Order Confirmation
          </div>
        </div>
      </footer>
    </div>
  );
}
