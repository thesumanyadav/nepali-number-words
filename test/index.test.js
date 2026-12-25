import test from "node:test";
import assert from "node:assert/strict";
import { numberToNepaliWords, toDevanagariDigits, toEnglishDigits, formatNPR } from "../src/index.js";

test("basic numbers", () => {
  assert.equal(numberToNepaliWords(0), "शून्य");
  assert.equal(numberToNepaliWords(1), "एक");
  assert.equal(numberToNepaliWords(10), "दश");
  assert.equal(numberToNepaliWords(99), "उनान्सय");
  assert.equal(numberToNepaliWords(100), "एक सय");
  assert.equal(numberToNepaliWords(115), "एक सय पन्ध्र");
});
test("lakh system", () => {
  assert.equal(numberToNepaliWords(1000), "एक हजार");
  assert.equal(numberToNepaliWords(100000), "एक लाख");
  assert.equal(numberToNepaliWords(123456), "एक लाख तेइस हजार चार सय छपन्न");
  assert.equal(numberToNepaliWords(10000000), "एक करोड");
  assert.equal(numberToNepaliWords("1,00,000"), "एक लाख");
});
test("decimals and negatives", () => {
  assert.equal(numberToNepaliWords(12.5), "बाह्र दशमलव पाँच");
  assert.equal(numberToNepaliWords(-5), "ऋण पाँच");
  assert.throws(() => numberToNepaliWords("abc"), TypeError);
});
test("digits", () => {
  assert.equal(toDevanagariDigits("2026"), "२०२६");
  assert.equal(toEnglishDigits("२०२६"), "2026");
});
test("formatNPR lakh grouping", () => {
  assert.equal(formatNPR(500), "Rs. 500");
  assert.equal(formatNPR(1234567), "Rs. 12,34,567");
  assert.equal(formatNPR(1234567, { devanagari: true }), "रु. १२,३४,५६७");
  assert.equal(formatNPR(1500.5, { decimals: 2 }), "Rs. 1,500.50");
});
