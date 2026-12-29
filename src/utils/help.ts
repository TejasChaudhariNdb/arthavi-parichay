// Help text allows **bold** and [links](/on-this-site/) only; everything else is escaped.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LINK = /\[([^\]]+)\]\((\/[^\s"()]*)\)/g;
export const inlineMd = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(LINK, '<a href="$2">$1</a>');
export const plainText = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(LINK, '$1');
export const shotUrl = (shot: string, device: 'desktop' | 'mobile') => `/images/help/${shot}-${device}.webp`;
