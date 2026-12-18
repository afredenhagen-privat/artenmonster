/** Startseite des Dumble Hub, auf der alle Apps als Kacheln stehen. */
export const HUB_URL = 'https://dumblehub.duckdns.org/'

/**
 * Rueckweg zur Startseite des Dumble Hub. Ein echter Link im selben Tab,
 * damit Tastatur, Vorlesen und "In neuem Tab oeffnen" wie gewohnt gehen.
 * Der Pfeil ist nur Deko, vorgelesen wird "Dumble Hub".
 */
export function HubLink({ className }: { className?: string }) {
  return (
    <a href={HUB_URL} className={className}>
      <span aria-hidden="true">← </span>Dumble Hub
    </a>
  )
}
