import { test } from "node:test";
import assert from "node:assert/strict";
import { priceCart, sanitizeLines, orderNumberFor, isValidPhone, normalizePhone, formatEgp } from "../lib/util.js";

const product = (over = {}) => ({
  id: "p1", slug: "clover", name_ar: "عسل", name_en: "Honey", price_piasters: 69000, ...over,
});

test("prices come from the database rows, not the browser", () => {
  const cart = priceCart([{ productId: "p1", quantity: 2 }], [product()], 0);
  assert.equal(cart.subtotal, 138000);
  assert.equal(cart.total, 138000);
});

test("shipping is added once", () => {
  const cart = priceCart([{ productId: "p1", quantity: 1 }], [product()], 5000);
  assert.equal(cart.shipping, 5000);
  assert.equal(cart.total, 74000);
});

test("a product without a price is refused instead of charged as zero", () => {
  const cart = priceCart([{ productId: "p1", quantity: 1 }], [product({ price_piasters: null })], 0);
  assert.equal(cart.lines.length, 0);
  assert.deepEqual(cart.unavailable, ["p1"]);
  assert.equal(cart.total, 0);
});

test("quantity is capped and junk lines are dropped", () => {
  const cart = priceCart([{ productId: "p1", quantity: 999 }], [product()], 0);
  assert.equal(cart.lines[0].quantity, 20);
  assert.deepEqual(sanitizeLines([{ productId: "p1", quantity: 2 }, { quantity: 3 }, "x", { productId: 5 }]), [
    { productId: "p1", quantity: 2 },
  ]);
});

test("order numbers use the Cairo date", () => {
  assert.equal(orderNumberFor(new Date("2026-12-31T22:30:00Z"), "ABCD"), "DS-270101-ABCD");
});

test("Egyptian mobile numbers validate and normalise", () => {
  assert.equal(isValidPhone("01012345678"), true);
  assert.equal(isValidPhone("+20 101 234 5678"), true);
  assert.equal(isValidPhone("0223456789"), false);
  assert.equal(normalizePhone("+20 101 234 5678"), "01012345678");
});

test("money formats in Arabic and English", () => {
  assert.match(formatEgp(69000, "en"), /690/);
  assert.ok(formatEgp(69000, "ar").length > 0);
});
