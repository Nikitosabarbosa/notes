export default function getDate() {
  const timestamp = Date.now();
  const seconds = Math.floor(timestamp / 1000);
  return seconds;
}
