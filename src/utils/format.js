export const formatMoney = (amount) => `$${Number(amount).toFixed(2)}`;

export const formatOrderDate = () =>
  new Date().toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
