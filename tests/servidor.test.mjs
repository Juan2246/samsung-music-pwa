import assert from 'node:assert/strict';
import test from 'node:test';
import { isAllowedImageUrl } from '../src/lib/server/coverHosts.js';
import { MAX_TEXT_LENGTH, readText } from '../src/lib/server/http.js';

const permitida = (url) => isAllowedImageUrl(new URL(url));

test('acepta las portadas de los servicios conocidos', () => {
  for (const url of [
    'https://i.scdn.co/image/abc',
    'https://is1-ssl.mzstatic.com/a.jpg',
    'https://I.YTIMG.com/vi/x/0.jpg',
  ]) assert.equal(permitida(url), true, url);
});

test('rechaza dominios parecidos, puertos, credenciales y direcciones internas', () => {
  for (const url of [
    'https://evilmzstatic.com/a.jpg',
    'https://mzstatic.com.atacante.net/a.jpg',
    'http://i.scdn.co/a.jpg',
    'https://i.scdn.co:8443/a.jpg',
    'https://usuario:clave@i.scdn.co/a.jpg',
    'https://127.0.0.1/a.jpg',
    'https://169.254.169.254/latest',
    'file:///etc/passwd',
  ]) assert.equal(permitida(url), false, url);
});

test('lee un texto recortado y descarta el vacío o demasiado largo', () => {
  const leer = (valor) => readText(new URLSearchParams({ q: valor }), 'q');

  assert.equal(leer('  Soda Stereo '), 'Soda Stereo');
  assert.equal(leer('   '), null);
  assert.equal(leer('a'.repeat(MAX_TEXT_LENGTH + 1)), null);
  assert.equal(readText(new URLSearchParams(), 'q'), null);
});
