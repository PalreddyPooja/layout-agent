export function transformLayout(
  layout: any,
  instruction: string
) {
  const updated = structuredClone(layout);

  const nodes = updated.nodes;

  const headline =
    nodes["text_1778486306230_8"];

  const product =
    nodes["img_1778489515746_17"];

  const badge =
    nodes["circle_1778488914968_15"];

  const badgeText =
    nodes["text_1778489078397_16"];

  // Convert to 9:16
  if (instruction.includes("9:16")) {
    updated.nodes[
      "artboard_1778485662755_3"
    ].height = 1920;
  }

  // Move headline to top
  if (
    instruction
      .toLowerCase()
      .includes("headline to top")
  ) {
    headline.y = 80;
  }

  // Make headline smaller
  if (
    instruction
      .toLowerCase()
      .includes("headline smaller")
  ) {
    headline.style.visual.fontSize = 56;
  }

  // Move badge higher
  if (
    instruction
      .toLowerCase()
      .includes("badge higher")
  ) {
    badge.y -= 120;
    badgeText.y -= 120;
  }

  // Keep product large
  if (
    instruction
      .toLowerCase()
      .includes("product large")
  ) {
    product.width = 950;
    product.height = 700;
  }

  return updated;
}