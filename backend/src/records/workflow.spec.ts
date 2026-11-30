import { resolveAction } from "./workflow";
describe("workflow actions", () => {
  it("maps valid actions to a status", () => { expect(resolveAction(Object.keys({"activate": "active", "mark_out_of_stock": "out_of_stock", "archive": "archived", "relist": "active"})[0])).toBe(Object.values({"activate": "active", "mark_out_of_stock": "out_of_stock", "archive": "archived", "relist": "active"})[0]); });
  it("rejects unsupported actions", () => { expect(() => resolveAction("not-a-real-action")).toThrow("Unsupported workflow action"); });
});
