const ONES = [
  "शून्य","एक","दुई","तीन","चार","पाँच","छ","सात","आठ","नौ","दश",
  "एघार","बाह्र","तेह्र","चौध","पन्ध्र","सोह्र","सत्र","अठार","उन्नाइस","बीस",
  "एक्काइस","बाइस","तेइस","चौबीस","पच्चीस","छब्बीस","सत्ताइस","अठ्ठाइस","उनन्तीस","तीस",
  "एकतीस","बत्तीस","तेत्तीस","चौँतीस","पैँतीस","छत्तीस","सैँतीस","अठतीस","उनन्चालीस","चालीस",
  "एकचालीस","बयालीस","त्रिचालीस","चवालीस","पैँतालीस","छयालीस","सच्चालीस","अठचालीस","उनन्चास","पचास",
  "एकाउन्न","बाउन्न","त्रिपन्न","चवन्न","पचपन्न","छपन्न","सन्ताउन्न","अन्ठाउन्न","उनन्साठी","साठी",
  "एकसठ्ठी","बयसठ्ठी","त्रिसठ्ठी","चौसठ्ठी","पैंसठ्ठी","छयसठ्ठी","सडसठ्ठी","अडसठ्ठी","उनन्सत्तरी","सत्तरी",
  "एकहत्तर","बहत्तर","त्रिहत्तर","चौहत्तर","पचहत्तर","छयहत्तर","सतहत्तर","अठहत्तर","उनासी","असी",
  "एकासी","बयासी","त्रियासी","चौरासी","पचासी","छयासी","सतासी","अठासी","उनान्नब्बे","नब्बे",
  "एकान्नब्बे","बयान्नब्बे","त्रियान्नब्बे","चौरान्नब्बे","पन्चान्नब्बे","छयान्नब्बे","सन्तान्नब्बे","अन्ठान्नब्बे","उनान्सय"
];
const SCALES = ["", "हजार", "लाख", "करोड", "अर्ब", "खर्ब", "नील"];
const DEV = "०१२३४५६७८९";

function under1000(n) {
  const parts = [];
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  if (hundred) parts.push(`${ONES[hundred]} सय`);
  if (rest) parts.push(ONES[rest]);
  return parts.join(" ");
}

/**
 * Convert a number to Nepali words using the South Asian
 * thousand / lakh / crore system.
 * numberToNepaliWords(123456) -> "एक लाख तेइस हजार चार सय छपन्न"
 */
export function numberToNepaliWords(value) {
  if (typeof value === "string") value = value.replace(/,/g, "").trim();
  const num = Number(value);
  if (!Number.isFinite(num)) throw new TypeError("Expected a finite number");
  if (num === 0) return ONES[0];
  const sign = num < 0 ? "ऋण " : "";
  const abs = Math.abs(num);
  const intPart = Math.floor(abs);
  const frac = String(abs).split(".")[1];

  let words = "";
  if (intPart === 0) {
    words = ONES[0];
  } else {
    // First group is 3 digits, then groups of 2 (lakh system).
    const groups = [];
    let rest = intPart;
    groups.push(rest % 1000);
    rest = Math.floor(rest / 1000);
    while (rest > 0) {
      groups.push(rest % 100);
      rest = Math.floor(rest / 100);
    }
    if (groups.length - 1 >= SCALES.length) throw new RangeError("Number too large");
    const parts = [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const g = groups[i];
      if (!g) continue;
      const chunk = i === 0 ? under1000(g) : ONES[g];
      parts.push(SCALES[i] ? `${chunk} ${SCALES[i]}` : chunk);
    }
    words = parts.join(" ");
  }
  if (frac) {
    const digits = [...frac].map((d) => ONES[Number(d)]).join(" ");
    words += ` दशमलव ${digits}`;
  }
  return sign + words;
}

/** "2026" -> "२०२६" */
export function toDevanagariDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => DEV[Number(d)]);
}

/** "२०२६" -> "2026" */
export function toEnglishDigits(value) {
  return String(value).replace(/[०-९]/g, (d) => String(DEV.indexOf(d)));
}

/**
 * Format an amount in Nepali (lakh) grouping.
 * formatNPR(1234567) -> "Rs. 12,34,567"
 * formatNPR(1234567, { devanagari: true }) -> "रु. १२,३४,५६७"
 */
export function formatNPR(value, options = {}) {
  const num = Number(String(value).replace(/,/g, ""));
  if (!Number.isFinite(num)) throw new TypeError("Expected a finite number");
  const sign = num < 0 ? "-" : "";
  const [intRaw, fracRaw] = String(Math.abs(num)).split(".");
  let int = intRaw;
  let grouped;
  if (int.length <= 3) {
    grouped = int;
  } else {
    const last3 = int.slice(-3);
    let head = int.slice(0, -3);
    const chunks = [];
    while (head.length > 2) {
      chunks.unshift(head.slice(-2));
      head = head.slice(0, -2);
    }
    if (head) chunks.unshift(head);
    grouped = [...chunks, last3].join(",");
  }
  const decimals = options.decimals ?? (fracRaw ? Math.min(fracRaw.length, 2) : 0);
  const frac = decimals ? "." + (fracRaw || "").padEnd(decimals, "0").slice(0, decimals) : "";
  const symbol = options.symbol ?? (options.devanagari ? "रु. " : "Rs. ");
  const out = `${sign}${symbol}${grouped}${frac}`;
  return options.devanagari ? toDevanagariDigits(out) : out;
}

export default { numberToNepaliWords, toDevanagariDigits, toEnglishDigits, formatNPR };
