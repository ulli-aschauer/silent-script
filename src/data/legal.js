// Firmenangaben für Impressum, Datenschutzerklärung und AGB – nur hier pflegen.
// Leere Werte ('') erscheinen auf der Seite als „[wird ergänzt]“.
export const COMPANY = {
  name: 'Silent Script',
  address: '',                 // z.B. 'Musterstraße 1, 50667 Köln'
  managingDirector: 'Patrick Hommes, LL.M.',
  registerCourt: 'Amtsgericht Köln',
  registerNumber: '',          // z.B. 'HRB 123456'
  taxNumber: '',               // Steuernummer
  vatId: '',                   // Umsatzsteuer-ID, z.B. 'DE123456789'
  email: '',
  phone: '',
  contentResponsible: '',      // Name und Anschrift der verantwortlichen Person (§ 18 Abs. 2 MStV)
};

// Dienstleister, die personenbezogene Daten verarbeiten (für die Datenschutzerklärung).
// Beim Umzug zu einem anderen Hoster oder bei Einrichtung des E-Mail-Versands hier anpassen.
export const PROVIDERS = {
  hosting: {
    name: 'GitHub Pages',
    company: 'GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA',
    note: 'GitHub ist unter dem EU-US Data Privacy Framework zertifiziert. Zusätzlich gelten die EU-Standardvertragsklauseln.',
  },
  email: '',                   // Name und Anschrift des E-Mail-Anbieters, sobald eingerichtet
};

export const LEGAL_UPDATED = 'Dezember 2026';
