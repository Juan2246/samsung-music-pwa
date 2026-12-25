// Solo se aceptan CDNs de portadas conocidos. Se compara el hostname exacto o
// un subdominio real (".mzstatic.com"), nunca con includes()/endsWith() a secas,
// para que "evilmzstatic.com" o "mzstatic.com.attacker.net" no pasen.
const EXACT_HOSTS = new Set([
  'i.scdn.co', // Spotify (portadas de álbum)
  'mosaic.scdn.co', // Spotify (mosaicos de playlist)
  'i.ytimg.com', // miniaturas de YouTube
  'lh3.googleusercontent.com', // portadas de YouTube Music
  'yt3.googleusercontent.com',
  'yt3.ggpht.com',
]);
const SUFFIX_HOSTS = [
  '.mzstatic.com', // iTunes / Apple Music (is1-ssl.mzstatic.com, etc.)
  '.spotifycdn.com', // Spotify (image-cdn-ak.spotifycdn.com, etc.)
  '.ytimg.com', // i1.ytimg.com, i9.ytimg.com...
];

export function isAllowedImageUrl(parsed) {
  if (parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password || parsed.port) return false;
  const host = parsed.hostname.toLowerCase();
  return EXACT_HOSTS.has(host) || SUFFIX_HOSTS.some((suffix) => host.endsWith(suffix));
}
