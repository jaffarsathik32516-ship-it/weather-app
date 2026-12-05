// Small SVG icons. Unlike emoji, they look the same on every device.
const CLOUD = <path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.500 4.300 4.300 0 0 0 7 18z" fill="#fff" />;
const SUN = (
  <g stroke="#ffd166" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="5" fill="#ffd166" />
    <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M4.6 19.4L6 18M18 6l1.4-1.4" />
  </g>
);

const shapes = {
  sun: SUN,
  partly: (
    <>
      <circle cx="16" cy="7" r="5" fill="#ffd166" />
      {CLOUD}
    </>
  ),
  cloud: CLOUD,
  fog: <path d="M3 8h18M5 12h16M3 16h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" />,
  rain: (
    <>
      <g transform="translate(0 -3)">{CLOUD}</g>
      <path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3" stroke="#6ec6ff" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  snow: (
    <>
      <g transform="translate(0 -3)">{CLOUD}</g>
      <path d="M8 20h.01M12 22h.01M16 20h.01" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  storm: (
    <>
      <g transform="translate(0 -3)">{CLOUD}</g>
      <path d="M13 14l-4 6h3l-1 4 5-7h-3l2-3z" fill="#ffd166" />
    </>
  ),
};

export default function WeatherIcon({ name, label }) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" role="img" aria-label={label}>
      {shapes[name]}
    </svg>
  );
}
