/** Support destinations remain empty until a human verifies them. */
export const supportChannels = [
  { name: 'Patreon', detail: 'Membresía voluntaria', status: 'verificado', destinationType: 'url', approvedValue: 'https://www.patreon.com/17320753/join' },
  { name: 'Ko-fi', detail: 'Apoyo puntual', status: 'verificado', destinationType: 'url', approvedValue: 'https://ko-fi.com/pilopia' },
  { name: 'PayPal', detail: 'Apoyo directo', status: 'verificado', destinationType: 'url', approvedValue: 'https://www.paypal.com/ncp/payment/A2TGCP4HN9FMJ' },
  { name: 'Nequi', detail: 'Para Colombia', status: 'verificado', destinationType: 'recipient', approvedValue: '/assets/support/qr-nequi.svg', qr: true },
  { name: 'Daviplata', detail: 'Para Colombia', status: 'verificado', destinationType: 'recipient', approvedValue: '/assets/support/qr-daviplata.svg', qr: true },
  { name: 'Vaki', detail: 'Campaña activa', status: 'inactivo', destinationType: 'url', approvedValue: null },
];

export function isActionable(channel) {
  return channel.status === 'verificado' && typeof channel.approvedValue === 'string' && channel.approvedValue.length > 0;
}

export function visibleSupportChannels(channels = supportChannels) {
  return channels.filter((channel) => channel.name !== 'Vaki' || isActionable(channel));
}
