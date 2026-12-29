const icons = {
  location: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r=".8" fill="currentColor" />
    </>
  ),
  phone: (
    <>
      <path d="m5 3 4 1 1.2 4-2.5 2a15 15 0 0 0 6.8 6.8l2-2.5 4 1.2 1 4c-.6 2-3.5 2.7-6 1.7C9.3 18.8 4.9 14.4 2.8 8.5 2 6.4 2.4 3.8 5 3Z" />
    </>
  ),
  email: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
};

export default function ContactIcon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {icons[name]}
    </svg>
  );
}
