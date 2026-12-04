export const CATEGORIES = [
  "All",
  "Protein",
  "Cereal and Dairy",
  "Dry Foods & Grain",
  "Flours and Poundo",
  "Drinks",
  "Spices and seasonings",
  "Vegetables and Tubers",
  "Sweet and Snacks",
  "Skin and Haircare",
  "Oils and vinegar",
];

const KNOWN_CATEGORIES = CATEGORIES.filter((c) => c !== "All");

// Trusts the sheet's own "category" column (matched case-insensitively so
// minor typing differences still resolve), falling back to "Dry Foods & Grain" for
// any row whose category doesn't match the known list.
export function resolveCategory(item) {
  const raw = String(item?.category ?? "").trim().toLowerCase();

  if (
    ["protein", "meat", "poultry", "fish", "fish and seafood", "meat, fish and poultry"].includes(raw)
  ) {
    return "Protein";
  }

  if (
    ["grain", "grains", "dry foods & grain", "dry foods and grain"].includes(raw)
  ) {
    return "Dry Foods & Grain";
  }

  return KNOWN_CATEGORIES.find((c) => c.toLowerCase() === raw) ?? "Dry Foods & Grain";
}
