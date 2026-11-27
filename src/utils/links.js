export function isHttpUrl(value = '') {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeFileLink(value = '') {
  if (isHttpUrl(value)) return true;
  return /^(?:\/(?!\/)|\.\/|\.\.\/)[^\s]*$/.test(value) && !/^(?:javascript|data):/i.test(value);
}
