import { runDomainTool } from "./tools.logic";

describe("ShopSphere business logic", () => {
  it("returns a valid result for the demo input", () => {
    const result = runDomainTool("reorder_point", {averageDailySales:5,supplierLeadDays:6,safetyStock:10,currentStock:20});
    expect(result).toBeDefined();
  });

  it("rejects invalid input", () => {
    expect(runDomainTool("reorder_point",{averageDailySales:-1,supplierLeadDays:6,safetyStock:10,currentStock:20})).toThrow();
  });

  it("rejects unknown tool keys", () => {
    expect(() => runDomainTool("unknown_tool", {})).toThrow("Unknown tool.");
  });
});
