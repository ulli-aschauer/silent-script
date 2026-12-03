import React from 'react';
import { LegalLayout, H2, P, Row, V } from './LegalLayout';
import { COMPANY as C } from '../../data/legal';

const ImpressumPage = () => (
  <LegalLayout title="Impressum">
    <P>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</P>

    <div className="mb-10">
      <div className="font-serif text-3xl text-[#14110F] mb-2">{C.name}</div>
      <div className="text-[#14110F]/80"><V value={C.address} /></div>
    </div>

    <div className="mb-10">
      <Row label="Vertretungsberechtigter Geschäftsführer" value={C.managingDirector} />
      <Row label="Registergericht" value={C.registerCourt} />
      <Row label="Handelsregister" value={C.registerNumber} />
      <Row label="Steuernummer" value={C.taxNumber} />
      <Row label="Umsatzsteuer-ID" value={C.vatId} />
      <Row label="E-Mail" value={C.email} />
      <Row label="Telefon" value={C.phone} />
      <Row label="Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV" value={C.contentResponsible} />
    </div>

    <H2>Verbraucherstreitbeilegung</H2>
    <P>
      Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
      Verbraucherschlichtungsstelle teilzunehmen.
    </P>

    <H2>Haftung für Links</H2>
    <P>
      Unsere Seite enthält gegebenenfalls Links zu externen Websites, auf deren Inhalte wir keinen Einfluss haben.
      Für diese fremden Inhalte ist stets der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von
      Rechtsverletzungen entfernen wir derartige Links umgehend.
    </P>

    <H2>Bildnachweis</H2>
    <P>Fotos: Unsplash (Unsplash-Lizenz).</P>
  </LegalLayout>
);

export default ImpressumPage;
