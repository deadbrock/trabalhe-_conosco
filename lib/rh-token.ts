export function readRhTokenIdentity(token: string): { nome?: string; email?: string } {
  const encoded = token.split(".")[1];
  if (!encoded) throw new Error("Token sem dados de usuário");

  const base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}
