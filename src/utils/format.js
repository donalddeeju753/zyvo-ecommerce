export const formatPrice = (value) =>
  `$${Number(value).toFixed(2)}`;

export const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

export const pad = (num) => String(num).padStart(2, "0");
