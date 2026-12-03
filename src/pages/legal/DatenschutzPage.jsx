import React from 'react';
import { LegalLayout, H2, H3, P, UL, Box, V, ILink } from './LegalLayout';
import { COMPANY as C, PROVIDERS } from '../../data/legal';

const DatenschutzPage = () => (
  <LegalLayout title="Datenschutzerklärung">
    <P>
      Der Schutz Ihrer Daten ist für uns selbstverständlich – Diskretion ist Teil unserer Arbeit. Diese Erklärung
      informiert Sie gemäß Art. 13 und 14 der Datenschutz-Grundverordnung (DSGVO) darüber, welche personenbezogenen
      Daten wir verarbeiten, wofür und auf welcher Rechtsgrundlage.
    </P>

    <H2>1. Verantwortlicher</H2>
    <Box>
      <div className="font-serif text-xl text-[#14110F]">{C.name}</div>
      <div className="text-[#14110F]/80"><V value={C.address} /></div>
      <div className="text-[#14110F]/80 mt-2">Vertreten durch: {C.managingDirector}</div>
      <div className="text-[#14110F]/80">E-Mail: <V value={C.email} /></div>
      <div className="text-[#14110F]/80">Telefon: <V value={C.phone} /></div>
    </Box>

    <H2>2. Das Wichtigste in Kürze</H2>
    <UL items={[
      'Wir setzen keine Cookies, keine Analyse- oder Tracking-Werkzeuge und keine Werbedienste ein.',
      'Schriftarten und Bilder sind direkt auf unserer Website gespeichert. Beim Aufruf werden keine Daten an Google, Bilddienste oder andere Drittanbieter übertragen.',
      'Daten aus Anfragen geben wir nur weiter, soweit es für die Vermittlung und Bearbeitung Ihres Auftrags nötig ist – und Ihren Namen erst nach Ihrer Zustimmung.',
    ]} />

    <H2>3. Hosting und Server-Logfiles</H2>
    <P>
      Unsere Website wird bei {PROVIDERS.hosting.name} betrieben ({PROVIDERS.hosting.company}). Beim Aufruf der
      Website verarbeitet der Hoster automatisch technische Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und
      Uhrzeit des Zugriffs, aufgerufene Seite, übertragene Datenmenge, Referrer-URL sowie Browser und Betriebssystem.
    </P>
    <P>
      Diese Daten sind technisch erforderlich, um die Website auszuliefern und ihre Sicherheit zu gewährleisten
      (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an einem sicheren, stabilen Betrieb).
      Sie werden nicht mit anderen Daten zusammengeführt und nach kurzer Zeit gelöscht. {PROVIDERS.hosting.note}
    </P>

    <H2>4. Lokale Speicherung im Browser</H2>
    <P>
      Wenn Sie sich im Autorenportal oder im Verwaltungsbereich anmelden, speichern wir eine Anmeldekennung im
      lokalen Speicher Ihres Browsers (Local Storage), damit Sie angemeldet bleiben. Diese Speicherung ist für den
      von Ihnen gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Beim Abmelden wird sie gelöscht;
      die Kennung läuft außerdem automatisch nach 12 Stunden ab.
    </P>

    <H2>5. Angebotsanfrage und Vermittlung von Autor:innen</H2>
    <P>Wenn Sie ein Angebot anfordern, verarbeiten wir:</P>
    <UL items={[
      'Name und E-Mail-Adresse',
      'Fachbereich, Art der Arbeit, Thema, Umfang, Abgabefrist und Ihre optionalen Details',
    ]} />
    <P>
      <strong>Zweck:</strong> Erstellung eines Angebots und Vermittlung einer passenden Autorin bzw. eines passenden
      Autors. <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen und
      Vertragserfüllung).
    </P>
    <H3>Wer sieht was?</H3>
    <UL items={[
      'Freigeschaltete Autor:innen des passenden Fachbereichs sehen Ihren Auftrag ohne Namen und E-Mail-Adresse (Fachbereich, Art, Thema, Umfang, Frist, Details). Bitte tragen Sie daher in Thema und Details keine Namen ein.',
      'Bevor ein Erstgespräch stattfindet, zeigen wir Ihnen Name, Qualifikation und Hochschulzugehörigkeit der vorgeschlagenen Person, damit Sie einen Interessenkonflikt (z. B. Ihre Prüferin oder Ihr Prüfer) ausschließen können.',
      'Erst wenn Sie bestätigen, erhält diese eine Person Ihren Namen und Ihre E-Mail-Adresse, um das Erstgespräch zu vereinbaren.',
    ]} />
    <P>
      Die Autor:innen sind zur Vertraulichkeit verpflichtet und dürfen Ihre Daten ausschließlich für die Abwicklung
      Ihres Auftrags verwenden.
    </P>

    <H2>6. Kontaktformular</H2>
    <P>
      Bei Nachrichten über das Kontaktformular verarbeiten wir Name, E-Mail-Adresse, Betreff und Nachricht, um Ihre
      Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag
      zielt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen).
    </P>

    <H2>7. Autorenportal</H2>
    <P>Bei der Registrierung als Autor:in verarbeiten wir:</P>
    <UL items={[
      'Name, Titel, E-Mail-Adresse und Passwort (nur als verschlüsselter Hash gespeichert)',
      'Qualifikation, Fachbereiche, Schwerpunkte, Hochschulzugehörigkeit und Kurzprofil',
      'Verfügbarkeit und Benachrichtigungseinstellungen',
      'Bewerbungen, übernommene Aufträge, Historie und Honorare',
    ]} />
    <P>
      <strong>Zweck:</strong> Prüfung und Freischaltung, Anzeige und Vermittlung passender Aufträge, Abrechnung.
      <strong> Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO. Name, Qualifikation, Hochschulzugehörigkeit und
      Kurzprofil zeigen wir ausschließlich Kund:innen, denen wir Sie für einen konkreten Auftrag vorstellen.
    </P>

    <H2>8. E-Mail-Benachrichtigungen</H2>
    <P>
      Wir versenden E-Mails zu Ihrer Anfrage bzw. – für Autor:innen – zu passenden neuen Aufträgen, sofern diese
      Benachrichtigung im Portal aktiviert ist. Der Versand erfolgt über unseren E-Mail-Anbieter
      {' '}<V value={PROVIDERS.email} />, mit dem ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO besteht.
      Benachrichtigungen zu neuen Aufträgen können Sie im Autorenportal jederzeit abschalten.
    </P>

    <H2>9. Empfänger und Übermittlung in Drittländer</H2>
    <P>
      Empfänger Ihrer Daten sind neben uns nur die unter Ziffer 3, 5 und 8 genannten Stellen. Soweit dabei Daten in die
      USA übermittelt werden, erfolgt dies auf Grundlage des Angemessenheitsbeschlusses der EU-Kommission zum EU-US
      Data Privacy Framework (Art. 45 DSGVO) bzw. von EU-Standardvertragsklauseln (Art. 46 DSGVO).
    </P>

    <H2>10. Speicherdauer</H2>
    <UL items={[
      'Anfragen ohne Vertragsschluss: Löschung spätestens 12 Monate nach der letzten Kommunikation.',
      'Vertragsdaten: für die Dauer des Vertrags; danach, soweit gesetzlich vorgeschrieben, bis zu 10 Jahre (§ 147 AO, § 257 HGB).',
      'Autorenkonten: bis zur Löschung des Kontos; abrechnungsrelevante Daten im Rahmen der gesetzlichen Aufbewahrungsfristen.',
      'Kontaktanfragen: Löschung, sobald die Anfrage abschließend bearbeitet ist, spätestens nach 12 Monaten.',
    ]} />

    <H2>11. Ihre Rechte</H2>
    <P>Sie haben jederzeit das Recht auf:</P>
    <UL items={[
      'Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)',
      'Berichtigung unrichtiger Daten (Art. 16 DSGVO)',
      'Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO)',
      'Datenübertragbarkeit (Art. 20 DSGVO)',
      'Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)',
    ]} />
    <Box>
      <div className="font-serif text-lg text-[#14110F] mb-2">Widerspruchsrecht (Art. 21 DSGVO)</div>
      <p className="text-[#14110F]/80 leading-relaxed">
        Soweit wir Daten auf Grundlage berechtigter Interessen (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, können Sie
        dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.
      </p>
    </Box>
    <P>Eine formlose Nachricht an <V value={C.email} /> genügt.</P>

    <H2>12. Beschwerderecht</H2>
    <P>
      Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist: Landesbeauftragte für
      Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Kavalleriestraße 2–4, 40213 Düsseldorf.
    </P>

    <H2>13. Pflicht zur Bereitstellung</H2>
    <P>
      Die Angabe Ihrer Daten ist freiwillig. Ohne Name, E-Mail-Adresse und Angaben zu Ihrer Arbeit können wir jedoch
      kein Angebot erstellen und keine Autorin bzw. keinen Autor vermitteln. Eine automatisierte Entscheidungsfindung
      oder Profiling im Sinne des Art. 22 DSGVO findet nicht statt; passende Aufträge werden Autor:innen lediglich
      anhand des gewählten Fachbereichs angezeigt.
    </P>

    <H2>14. Verschlüsselung</H2>
    <P>Unsere Website nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung (erkennbar an „https://“ in der Adresszeile).</P>

    <P>Weitere Informationen finden Sie in unseren <ILink to="/agb">AGB</ILink> und im <ILink to="/impressum">Impressum</ILink>.</P>
  </LegalLayout>
);

export default DatenschutzPage;
