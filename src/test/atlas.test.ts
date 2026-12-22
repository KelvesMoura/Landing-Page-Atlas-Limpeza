import { describe, expect, it } from "vitest";
import { atlas, whatsappUrl } from "@/lib/atlas";
describe("Regras de atendimento da Atlas", () => {
  it("direciona orçamentos ao WhatsApp informado", () => {
    expect(new URL(whatsappUrl()).pathname).toBe("/5517996284074");
    expect(new URL(whatsappUrl("restauração de pisos")).searchParams.get("text")).toContain(
      "restauração de pisos",
    );
  });
  it("mantém a cobertura de até 100 km", () => expect(atlas.coverageKm).toBe(100));
  it("mantém antecedência mínima de 3 dias", () => expect(atlas.noticeDays).toBe(3));
  it("distingue os 3 funcionários diretos dos 3 profissionais de apoio", () => {
    expect(atlas.directEmployees).toBe(3);
    expect(atlas.operationalSupport).toBe(3);
  });
});
