export function passwordError(value) {
  if (typeof value !== 'string' || value.length < 8) return 'كلمة السر لازم تكون ٨ أحرف على الأقل.';
  if (new TextEncoder().encode(value).length > 72) return 'كلمة السر طويلة جداً. اختار كلمة أقصر.';
  return '';
}
