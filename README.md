# nepali-number-words

Convert numbers to **Nepali words** using the South Asian thousand / lakh / crore system, convert digits to Devanagari, and format Nepali rupees with lakh-style grouping. Zero dependencies. Works in Node.js 18+ and modern browsers (ES modules).

Useful for invoices, receipts, cheque amounts, school projects, and Nepali-language apps where `123456` must read as words, not digits.

## Install

```bash
npm install nepali-number-words
```

## Usage

```js
import { numberToNepaliWords, formatNPR, toDevanagariDigits } from "nepali-number-words";

numberToNepaliWords(123456);
// "एक लाख तेइस हजार चार सय छपन्न"

numberToNepaliWords(10000000);
// "एक करोड"

numberToNepaliWords(12.5);
// "बाह्र दशमलव पाँच"

formatNPR(1234567);
// "Rs. 12,34,567"

formatNPR(1234567, { devanagari: true });
// "रु. १२,३४,५६७"

toDevanagariDigits("2026");
// "२०२६"
```

## API

- `numberToNepaliWords(value)` — number or numeric string (commas allowed). Supports negatives and decimals.
- `formatNPR(value, options?)` — lakh grouping. Options: `devanagari` (boolean), `decimals` (number), `symbol` (string).
- `toDevanagariDigits(value)` — `2026` → `२०२६`
- `toEnglishDigits(value)` — `२०२६` → `2026`

## Why lakh grouping?

Nepal groups large numbers as thousand, lakh, and crore — `12,34,567`, not the Western `1,234,567`. This library follows the Nepali convention in both words and formatting.

## Contributing

Issues and pull requests are welcome. Please add a test for any new behavior and run `npm test` before submitting. Corrections to Nepali spellings are especially welcome — open an issue with a reliable source.

## License

MIT © Suman Yadav (Suman Yadav Dev) — https://sumankumaryadav.com.np
