export function getTime() {
  const formatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'full',
    timeStyle: 'short'
  });

  return `Current local time: ${formatter.format(new Date())}`;
}