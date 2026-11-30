export const transitions: Record<string, string> = {
  "activate": "active",
  "mark_out_of_stock": "out_of_stock",
  "archive": "archived",
  "relist": "active"
};
export function resolveAction(action: string): string {
  const next = transitions[action];
  if (!next) throw new Error(`Unsupported workflow action: ${action}`);
  return next;
}
