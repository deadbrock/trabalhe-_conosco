// Keep the reported spelling correction scoped to the exact name.
export function rhDisplayName(name: string): string {
  return name.trim().toLocaleLowerCase("pt-BR") === "ladia" ? "Lidia" : name;
}
