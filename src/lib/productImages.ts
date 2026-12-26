export function getBangladeshiProductImage(
  name: string,
  category?: string
): string {
  const value = `${name} ${category || ""}`.toLowerCase();

  if (value.includes("mango") || value.includes("আম")) {
    return "/products/mango.svg";
  }

  if (
    value.includes("hilsa") ||
    value.includes("ilish") ||
    value.includes("fish") ||
    value.includes("মাছ")
  ) {
    return "/products/hilsa.svg";
  }

  if (value.includes("rice") || value.includes("চাল")) {
    return "/products/rice.svg";
  }

  if (value.includes("milk") || value.includes("দুধ")) {
    return "/products/milk.svg";
  }

  if (value.includes("lentil") || value.includes("dal") || value.includes("ডাল")) {
    return "/products/lentils.svg";
  }

  if (
    value.includes("vegetable") ||
    value.includes("সবজি") ||
    value.includes("potato") ||
    value.includes("tomato")
  ) {
    return "/products/vegetables.svg";
  }

  return "/products/vegetables.svg";
}
