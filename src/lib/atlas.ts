export const atlas = {
  whatsapp: '5517981632715',
  coverageKm: 100,
  noticeDays: 3,
  directEmployees: 3,
  operationalSupport: 3,
};
export function whatsappUrl(service?: string) {
  const message = service
    ? `Olá, Atlas! Gostaria de solicitar um orçamento para ${service}.`
    : 'Olá, Atlas! Gostaria de solicitar um orçamento para limpeza e conservação.';
  return `https://wa.me/${atlas.whatsapp}?text=${encodeURIComponent(message)}`;
}
