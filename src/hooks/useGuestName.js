export default function useGuestName() {
  return new URLSearchParams(window.location.search).get('to') || ''
}
