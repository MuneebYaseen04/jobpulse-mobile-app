export function formatDate(value) {
  if (!value) return 'Recently posted';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Recently posted';
  return date.toLocaleDateString(undefined, {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}
