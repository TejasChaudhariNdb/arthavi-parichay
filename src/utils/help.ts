// Help text allows **bold** only; everything else is escaped.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inlineMd = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
export const plainText = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1');
export const shotUrl = (shot: string, device: 'desktop' | 'mobile') => `/images/help/${shot}-${device}.webp`;
