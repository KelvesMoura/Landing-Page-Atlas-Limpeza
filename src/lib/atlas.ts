export const atlas = {
  whatsapp: '5517981632715',
  coverageKm: 100,
  noticeDays: 3,
  directEmployees: 3,
  operationalSupport: 3,
  address: {
    street: "R. Onófre Gomes de Carvalho, 77 - Conj. Hab. São Deocleciano",
    city: "São José do Rio Preto - SP, 15057-190",
  },
};
// Abre o Google Maps já no modo rotas, com o endereço da Atlas como destino.
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${atlas.address.street}, ${atlas.address.city}`,
)}`;
export function whatsappUrl(service?: string) {
  const message = service
    ? `Olá, Atlas! Gostaria de solicitar um orçamento para ${service}.`
    : 'Olá, Atlas! Gostaria de solicitar um orçamento para limpeza e conservação.';
  return `https://wa.me/${atlas.whatsapp}?text=${encodeURIComponent(message)}`;
}
