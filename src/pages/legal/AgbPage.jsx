import React from 'react';
import { LegalLayout, H2, H3, P, UL, Box, V, ILink } from './LegalLayout';
import { COMPANY as C } from '../../data/legal';

const Sec = ({ n, title, children }) => (
  <section>
    <H3>§ {n} {title}</H3>
    {children}
  </section>
);

const AgbPage = () => (
  <LegalLayout title="Allgemeine Geschäftsbedingungen">
    <P>
      Diese AGB bestehen aus zwei Teilen: <a href="#teil-a" className="text-[#C1613E] underline">Teil A</a> gilt für
      Kund:innen, <a href="#teil-b" className="text-[#C1613E] underline">Teil B</a> für Autor:innen, die unser
      Autorenportal nutzen.
    </P>

    {/* ================================================================ */}
    <H2 id="teil-a">Teil A – Bedingungen für Kund:innen</H2>

    <Sec n="1" title="Geltungsbereich und Anbieter">
      <P>
        (1) Diese Bedingungen gelten für alle Verträge zwischen {C.name}, <V value={C.address} />, vertreten durch
        {' '}{C.managingDirector} (im Folgenden „wir“), und unseren Kund:innen über Leistungen unseres
        wissenschaftlichen Konzeptservice.
      </P>
      <P>(2) Abweichende Bedingungen der Kund:innen gelten nur, wenn wir ihnen ausdrücklich in Textform zustimmen.</P>
    </Sec>

    <Sec n="2" title="Leistungen">
      <P>
        (1) Wir unterstützen bei wissenschaftlichen Arbeiten, insbesondere durch Themenfindung, Exposés,
        Gliederungen, Literatur- und Quellenrecherche, Konzepte, Mustertexte, Lektorat und Korrektorat. Der genaue
        Leistungsumfang ergibt sich aus dem jeweiligen Angebot.
      </P>
      <P>
        (2) Unsere Arbeitsergebnisse sind Vorlagen und Arbeitsgrundlagen zur eigenen Weiterverarbeitung. Sie dienen
        der Orientierung, dem Verständnis des Themas und als Ausgangspunkt für die eigene Arbeit.
      </P>
      <Box>
        <p className="text-[#14110F]/85 leading-relaxed">
          <strong>Wichtig:</strong> Die Kund:innen sind allein dafür verantwortlich, die für sie geltenden Prüfungs-
          und Studienordnungen sowie die Regeln guter wissenschaftlicher Praxis einzuhalten. Arbeitsergebnisse dürfen
          nicht unverändert oder als eigene Prüfungsleistung eingereicht werden, wenn dies gegen diese Regeln oder
          gegen eine abgegebene Eigenständigkeitserklärung verstößt.
        </p>
      </Box>
      <P>(3) Wir schulden die sorgfältige Erbringung der vereinbarten Leistung, nicht jedoch einen bestimmten Prüfungserfolg oder eine bestimmte Note.</P>
    </Sec>

    <Sec n="3" title="Vertragsschluss">
      <P>
        (1) Die Darstellung unserer Leistungen auf der Website ist kein verbindliches Angebot. Mit dem Formular
        „Angebot anfordern“ geben Kund:innen eine unverbindliche Anfrage ab.
      </P>
      <P>
        (2) Wir senden daraufhin ein individuelles Angebot in Textform (z. B. per E-Mail). Der Vertrag kommt zustande,
        wenn die Kund:innen dieses Angebot in Textform annehmen.
      </P>
    </Sec>

    <Sec n="4" title="Vermittlung von Autor:innen, Erstgespräch, Interessenkonflikte">
      <P>
        (1) Wir setzen für die Leistungen qualifizierte, selbständige Autor:innen ein. Vertragspartner der Kund:innen
        sind ausschließlich wir.
      </P>
      <P>
        (2) Vor Beginn der Zusammenarbeit stellen wir eine passende Person vor und nennen dabei Name, Qualifikation und
        Hochschulzugehörigkeit. Die Kund:innen sind verpflichtet, uns unverzüglich mitzuteilen, wenn sie diese Person
        kennen, insbesondere wenn sie an ihrer Betreuung, Prüfung oder Bewertung beteiligt ist oder sein könnte. In
        diesem Fall schlagen wir eine andere Person vor.
      </P>
      <P>
        (3) Nach Bestätigung durch die Kund:innen findet ein unverbindliches Erstgespräch statt. Beide Seiten können
        danach ohne Angabe von Gründen von der Zusammenarbeit absehen; wir suchen dann eine andere passende Person.
      </P>
    </Sec>

    <Sec n="5" title="Mitwirkung der Kund:innen">
      <P>
        Die Kund:innen stellen alle für die Leistung nötigen Informationen rechtzeitig zur Verfügung, insbesondere
        Thema, Vorgaben der Hochschule, Zitierweise, Fristen und vorhandene Vorarbeiten. Verzögerungen durch fehlende
        Mitwirkung verlängern vereinbarte Fristen entsprechend.
      </P>
    </Sec>

    <Sec n="6" title="Preise und Zahlung">
      <P>(1) Es gelten die im Angebot genannten Preise. Sie verstehen sich, soweit nicht anders angegeben, inklusive der gesetzlichen Umsatzsteuer.</P>
      <P>
        (2) Bei Lieferung in Etappen (z. B. kapitelweise) kann im Angebot eine Zahlung je Etappe vereinbart werden.
        Rechnungen sind innerhalb von 14 Tagen ohne Abzug fällig.
      </P>
    </Sec>

    <Sec n="7" title="Fristen und Lieferung">
      <P>
        (1) Vereinbarte Liefertermine halten wir sorgfältig ein. Die Lieferung erfolgt elektronisch.
      </P>
      <P>(2) Können wir einen Termin aus Gründen, die wir nicht zu vertreten haben (z. B. Krankheit der Autorin oder des Autors), nicht einhalten, informieren wir unverzüglich und stellen nach Möglichkeit eine Vertretung.</P>
    </Sec>

    <Sec n="8" title="Änderungswünsche und Mängel">
      <P>
        (1) Die Kund:innen können zu jeder Etappe Anmerkungen geben. Im Angebot vereinbarte Korrekturschleifen sind im
        Preis enthalten; darüber hinausgehende Änderungen, insbesondere eine nachträgliche Änderung von Thema oder
        Vorgaben, werden gesondert vereinbart.
      </P>
      <P>(2) Bei Mängeln gelten die gesetzlichen Vorschriften. Wir haben zunächst das Recht zur Nachbesserung.</P>
    </Sec>

    <Sec n="9" title="Haftung">
      <P>
        (1) Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder
        Gesundheit sowie nach dem Produkthaftungsgesetz.
      </P>
      <P>
        (2) Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den
        vertragstypischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist die Haftung für leichte Fahrlässigkeit
        ausgeschlossen.
      </P>
      <P>
        (3) Wir haften nicht für Folgen, die daraus entstehen, dass Kund:innen Arbeitsergebnisse entgegen § 2 Abs. 2
        verwenden, insbesondere nicht für prüfungsrechtliche Konsequenzen.
      </P>
    </Sec>

    <Sec n="10" title="Vertraulichkeit">
      <P>
        Wir behandeln alle Informationen zu Kund:innen und ihren Arbeiten streng vertraulich. Autor:innen sehen bis zur
        Bestätigung durch die Kund:innen keine Namen oder Kontaktdaten und sind ebenfalls zur Verschwiegenheit
        verpflichtet. Näheres regelt unsere <ILink to="/datenschutz">Datenschutzerklärung</ILink>.
      </P>
    </Sec>

    <Sec n="11" title="Nutzungsrechte">
      <P>
        Mit vollständiger Zahlung erhalten die Kund:innen ein einfaches, zeitlich unbeschränktes Recht, die
        Arbeitsergebnisse für eigene Zwecke im Rahmen von § 2 zu nutzen. Eine Veröffentlichung oder Weitergabe an
        Dritte bedarf unserer Zustimmung.
      </P>
    </Sec>

    <Sec n="12" title="Kündigung und Stornierung">
      <P>
        (1) Kund:innen können den Vertrag nach den gesetzlichen Vorschriften kündigen (§ 648 BGB bzw. § 627 BGB).
        Bereits erbrachte Leistungen sind zu vergüten.
      </P>
      <P>(2) Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.</P>
    </Sec>

    <Sec n="13" title="Widerrufsrecht für Verbraucher:innen">
      <P>Verbraucher:innen steht ein gesetzliches Widerrufsrecht zu:</P>
      <Box>
        <div className="font-serif text-xl text-[#14110F] mb-3">Widerrufsbelehrung</div>
        <p className="text-[#14110F]/85 leading-relaxed mb-3"><strong>Widerrufsrecht.</strong> Sie haben das Recht,
          binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt
          vierzehn Tage ab dem Tag des Vertragsabschlusses.</p>
        <p className="text-[#14110F]/85 leading-relaxed mb-3">
          Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({C.name}, <V value={C.address} />, E-Mail:
          {' '}<V value={C.email} />, Telefon: <V value={C.phone} />) mittels einer eindeutigen Erklärung (z. B. ein mit
          der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren.
          Sie können dafür das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.
          Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts
          vor Ablauf der Widerrufsfrist absenden.
        </p>
        <p className="text-[#14110F]/85 leading-relaxed mb-3"><strong>Folgen des Widerrufs.</strong> Wenn Sie diesen
          Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und
          spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses
          Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der
          ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes
          vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.</p>
        <p className="text-[#14110F]/85 leading-relaxed mb-3">Haben Sie verlangt, dass die Dienstleistungen während der
          Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis
          zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags
          unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen
          Dienstleistungen entspricht.</p>
        <p className="text-[#14110F]/85 leading-relaxed"><strong>Erlöschen des Widerrufsrechts.</strong> Das
          Widerrufsrecht erlischt bei einem Vertrag zur Erbringung von Dienstleistungen, wenn wir die Dienstleistung
          vollständig erbracht haben und mit der Ausführung erst begonnen haben, nachdem Sie dazu Ihre ausdrückliche
          Zustimmung gegeben und gleichzeitig Ihre Kenntnis davon bestätigt haben, dass Sie Ihr Widerrufsrecht bei
          vollständiger Vertragserfüllung durch uns verlieren.</p>
      </Box>
      <Box>
        <div className="font-serif text-xl text-[#14110F] mb-3">Muster-Widerrufsformular</div>
        <p className="text-[#14110F]/85 leading-relaxed mb-3">(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie
          bitte dieses Formular aus und senden Sie es zurück.)</p>
        <p className="text-[#14110F]/85 leading-relaxed whitespace-pre-line">
          {`An ${C.name}, `}<V value={C.address} />{', E-Mail: '}<V value={C.email} />{`

Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung:
Bestellt am (*) / erhalten am (*):
Name des/der Verbraucher(s):
Anschrift des/der Verbraucher(s):
Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier):
Datum:

(*) Unzutreffendes streichen.`}
        </p>
      </Box>
    </Sec>

    <Sec n="14" title="Schlussbestimmungen">
      <P>
        (1) Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Gegenüber
        Verbraucher:innen gilt diese Rechtswahl nur, soweit dadurch nicht zwingende Schutzvorschriften des Staates
        entzogen werden, in dem sie ihren gewöhnlichen Aufenthalt haben.
      </P>
      <P>(2) Ist die Kundin oder der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen, ist Gerichtsstand Köln.</P>
      <P>(3) Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</P>
      <P>(4) Sollten einzelne Bestimmungen unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.</P>
    </Sec>

    {/* ================================================================ */}
    <H2 id="teil-b">Teil B – Nutzungsbedingungen für Autor:innen</H2>

    <Sec n="1" title="Registrierung und Freischaltung">
      <P>
        (1) Die Registrierung im Autorenportal ist kostenlos. Ein Anspruch auf Freischaltung besteht nicht; wir prüfen
        Qualifikation und Angaben und entscheiden über die Freischaltung.
      </P>
      <P>
        (2) Alle Angaben müssen wahrheitsgemäß und aktuell sein. Dies gilt insbesondere für Hochschulen, an denen Sie
        lehren, prüfen oder anderweitig an Bewertungen beteiligt sind – diese Angabe dient dem Schutz vor
        Interessenkonflikten.
      </P>
      <P>(3) Zugangsdaten sind geheim zu halten und dürfen nicht an Dritte weitergegeben werden.</P>
    </Sec>

    <Sec n="2" title="Aufträge und Bewerbungen">
      <P>
        (1) Im Portal werden offene Aufträge aus Ihren Fachbereichen angezeigt. Eine Pflicht zur Bewerbung besteht
        nicht. Sie entscheiden selbst, ob Sie über die nötige Fachkenntnis verfügen.
      </P>
      <P>
        (2) Eine Bewerbung begründet keinen Anspruch auf Auftragserteilung. Wir stellen den Kund:innen eine passende
        Person vor; nach Bestätigung durch die Kund:innen und dem Erstgespräch entscheiden beide Seiten frei über die
        Zusammenarbeit.
      </P>
      <P>
        (3) Sind Sie an Betreuung, Prüfung oder Bewertung der jeweiligen Kund:innen beteiligt oder könnten Sie es sein,
        dürfen Sie sich nicht bewerben bzw. müssen uns dies unverzüglich mitteilen.
      </P>
    </Sec>

    <Sec n="3" title="Selbständigkeit und Honorar">
      <P>
        (1) Sie werden als selbständige Auftragnehmer:in tätig. Ein Arbeitsverhältnis wird nicht begründet. Für die
        Versteuerung Ihrer Einkünfte und gegebenenfalls Sozialversicherung sind Sie selbst verantwortlich.
      </P>
      <P>
        (2) Das Honorar ergibt sich aus der Angabe beim jeweiligen Auftrag bzw. einer gesonderten Vereinbarung. Es wird
        nach Abschluss des Auftrags bzw. der vereinbarten Etappen fällig.
      </P>
    </Sec>

    <Sec n="4" title="Vertraulichkeit und Datenschutz">
      <P>
        (1) Alle Informationen zu Aufträgen und Kund:innen sind streng vertraulich zu behandeln – auch nach Ende der
        Zusammenarbeit. Kundendaten dürfen ausschließlich für die Abwicklung des jeweiligen Auftrags verwendet werden.
      </P>
      <P>
        (2) Kund:innen, die Sie über uns kennenlernen, dürfen Sie nicht unter Umgehung von {C.name} für vergleichbare
        Leistungen beauftragen oder abwerben.
      </P>
    </Sec>

    <Sec n="5" title="Sperrung und Kündigung">
      <P>
        (1) Sie können Ihr Konto jederzeit durch Nachricht an <V value={C.email} /> löschen lassen. Laufende Aufträge
        sind vertragsgemäß abzuschließen.
      </P>
      <P>
        (2) Wir können Konten bei Verstößen gegen diese Bedingungen, insbesondere gegen Vertraulichkeit oder
        Wahrheitspflicht, sperren oder löschen.
      </P>
    </Sec>

    <Sec n="6" title="Schlussbestimmungen">
      <P>Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist, soweit zulässig, Köln.</P>
    </Sec>
  </LegalLayout>
);

export default AgbPage;
