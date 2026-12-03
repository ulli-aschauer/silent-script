// Jahre seit Gründung (2011) – zählt jedes Jahr automatisch weiter.
const YEARS_ACTIVE = new Date().getFullYear() - 2011;

export const translations = {
  de: {
    nav: { about: 'Agentur', services: 'Leistungen', authors: 'Fachbereiche', process: 'Ablauf', contact: 'Kontakt' },
    langToggle: 'EN',
    hero: {
      eyebrow: 'Wissenschaftlicher Konzeptservice seit 2011',
      title: 'Silent Script.',
      titleAccent: 'Ihre Gedanken. Unser Handwerk.',
      subtitle: 'Wir schreiben wissenschaftliche Arbeiten, die überzeugen — diskret, präzise und akademisch fundiert.',
      cta1: 'Jetzt unverbindliches Angebot anfordern',
      cta2: 'Wie wir arbeiten'
    },
    about: {
      kicker: 'Agentur|Leise. Klar. Fundiert.',
      title: 'Ihre Agentur für wissenschaftliches Schreiben',
      lead: 'Silent Script wurde von Akademikern für Akademiker gegründet. Wir verstehen den Druck von Fristen, den Anspruch an Qualität und den Wunsch nach Diskretion. Deshalb arbeiten wir seit über einem Jahrzehnt still im Hintergrund — damit Sie im Vordergrund glänzen können.',
      h1: 'Unser Herz schlägt für Wissenschaft',
      p1: 'Wir sind keine Textfabrik. Bei uns arbeiten promovierte Autorinnen und Autoren, die Ihr Fachgebiet nicht nur kennen, sondern lieben. Jede Arbeit entsteht in einem persönlichen Dialog — Ihre These, Ihr Stil, Ihre Argumentation.',
      h2: 'Mit dem Kopf voller Argumente...',
      p2: 'Von der ersten Recherche bis zum Literaturverzeichnis begleiten wir Sie durch jede Phase Ihrer Arbeit. Bachelor, Master, Dissertation, Journal Paper — wir kennen die formalen Anforderungen jeder deutschen und internationalen Hochschule.',
      h3: 'Ein Gespür für gute Argumentation...',
      p3: 'Was uns von anderen unterscheidet, ist unser Bauchgefühl für Struktur. Wir wissen, wann ein Argument sitzt und wann ihm die Belege fehlen. Diese Intuition ist über Jahre gewachsen — und sie ist Ihr Vorteil.'
    },
    stats: {
      kicker: 'Zahlen & Fakten|In aller Stille...',
      items: [
        { n: YEARS_ACTIVE, label: 'Jahre still im', suffix: 'Hintergrund...' },
        { n: 3, label: 'Standorte in', suffix: 'Berlin, Wien, Zürich...' },
        { n: 12400, label: 'begleitete', suffix: 'Arbeiten seit 2011...' },
        { n: 47, label: 'wissenschaftliche', suffix: 'Fachbereiche...' }
      ],
      tail: '...bis zur\nAbgabe.'
    },
    services: {
      kicker: 'Leistungen|Präzision, die trägt.',
      title: 'Arbeiten, die überzeugen',
      lead: 'Jede wissenschaftliche Arbeit ist ein Unikat. Deshalb bieten wir kein Baukastensystem, sondern maßgeschneiderte Begleitung — von der Themenfindung bis zur Endkorrektur.',
      tabs: [
        { id: 1, tag: 'Abschluss', name: 'Bachelor & Master', body: 'Ob Bachelorarbeit im letzten Semester oder Masterthesis in einer Fremdsprache — wir liefern strukturierte, sauber referenzierte Rohtexte, die Sie als Grundlage für Ihre eigene Arbeit verwenden können. Auf Wunsch inklusive Themenfindung, Exposé und Gliederung. Jede Arbeit wird auf Ihre Universität, Ihren Betreuer und Ihren persönlichen Sprachstil zugeschnitten.' },
        { id: 2, tag: 'Promotion', name: 'Dissertation & Habil', body: 'Eine Dissertation ist ein Marathon. Wir laufen ihn mit Ihnen. Von der Forschungsfrage über die Methodik bis zur Diskussion — unsere promovierten Fachautor:innen unterstützen Sie kapitelweise, empirisch wie theoretisch. Auch statistische Auswertungen mit SPSS, R oder Stata gehören zum Repertoire.' },
        { id: 3, tag: 'Publikation', name: 'Paper & Fachartikel', body: 'Sie haben Daten, aber keine Zeit für das Manuskript? Wir formulieren Ihre Forschung publikationsreif — angepasst an das Zieljournal, mit korrekter Zitierweise (APA, Harvard, Chicago, Vancouver) und passendem Reviewer-Ton. Peer-Review-tauglich in Deutsch und Englisch.' }
      ]
    },
    authors: {
      kicker: 'Unsere Autoren|Wenn Fachwissen leise spricht...',
      title: 'Fundamental. Fachlich. Familiär.',
      lead: 'Bei Silent Script schreibt kein Algorithmus und kein Berufseinsteiger. Unsere Autor:innen sind promoviert, habilitiert oder unterrichten selbst an renommierten Hochschulen. Sie kommen aus über 47 Fachbereichen — von Medizin bis Rechtswissenschaft, von BWL bis Philosophie.',
      cards: [
        { field: 'Wirtschaft & Recht', name: 'Dr. iur. / Dr. rer. pol.', desc: 'Steuerrecht, Handelsrecht, Corporate Finance, Controlling und Volkswirtschaftslehre.' },
        { field: 'Medizin & Life Science', name: 'Dr. med. / Dr. rer. nat.', desc: 'Klinische Studien, Pharmakologie, Molekularbiologie und Pflegewissenschaft.' },
        { field: 'Geistes- & Sozialwissenschaft', name: 'Dr. phil. / Dr. rer. soc.', desc: 'Literaturwissenschaft, Soziologie, Psychologie, Pädagogik und Politikwissenschaft.' },
        { field: 'Ingenieur & Informatik', name: 'Dr.-Ing. / Dr. rer. nat.', desc: 'Maschinenbau, Elektrotechnik, Data Science, KI und Softwarearchitektur.' }
      ]
    },
    process: {
      kicker: 'Ablauf|In vier stillen Schritten.',
      title: 'So arbeiten wir',
      steps: [
        { n: '01', t: 'Erstgespräch', d: 'Sie schildern Ihr Thema, Ihre Deadline und Ihre Wünsche. Kostenlos und unverbindlich.' },
        { n: '02', t: 'Autor:in-Matching', d: 'Wir wählen aus verschiedenen Fachautor:innen die passende Person für Ihr Fachgebiet.' },
        { n: '03', t: 'Kapitelweise Lieferung', d: 'Sie erhalten Ihre Arbeit in Etappen, kommentieren jede Passage und lenken den Kurs.' },
        { n: '04', t: 'Endkorrektur', d: 'Lektorat, Plagiatsprüfung und formale Endkontrolle — alles inklusive.' }
      ]
    },
    contact: {
      kicker: 'Kontakt|Lassen Sie uns leise beginnen.',
      title: 'Ihre Anfrage',
      lead: 'Erzählen Sie uns von Ihrem Projekt. Wir melden uns innerhalb von 24 Stunden — diskret, per E-Mail, wie Sie es wünschen.',
      f: { name: 'Name', email: 'E-Mail', subject: 'Fachbereich / Art der Arbeit', message: 'Ihre Nachricht', send: 'Anfrage senden', sending: 'Wird gesendet...', ok: 'Danke! Wir melden uns innerhalb von 24 Stunden.', err: 'Etwas ist schiefgelaufen. Bitte erneut versuchen.' }
    },
    footer: {
      tag: 'Wissenschaft. Diskret. Fundiert.',
      col1: 'Silent Script',
      col2: 'Kontakt',
      col3: 'Rechtliches',
      links: ['Impressum', 'Datenschutz', 'AGB'],
      copy: '© 2027 Silent Script — Alle Rechte vorbehalten.'
    }
  },
  en: {
    nav: { about: 'Agency', services: 'Services', authors: 'Disciplines', process: 'Process', contact: 'Contact' },
    langToggle: 'DE',
    hero: {
      eyebrow: 'Academic concept service since 2011',
      title: 'Silent Script.',
      titleAccent: 'Your ideas. Our craft.',
      subtitle: 'We write academic papers that convince — discreetly, precisely and scholarly grounded.',
      cta1: 'Get a free quote',
      cta2: 'How we work'
    },
    about: {
      kicker: 'Agency|Quiet. Clear. Founded.',
      title: 'Your academic writing agency',
      lead: 'Silent Script was founded by academics for academics. We understand deadline pressure, the demand for quality and the need for discretion. For over a decade we have worked quietly in the background — so you can shine in the foreground.',
      h1: 'Our heart beats for scholarship',
      p1: 'We are not a text factory. Our authors hold doctorates and love their field. Every paper is developed in a personal dialogue — your thesis, your voice, your argument.',
      h2: 'A head full of arguments...',
      p2: 'From initial research to the bibliography we accompany you through every phase. Bachelor, Master, Dissertation, Journal Paper — we know the formal requirements of every German and international university.',
      h3: 'A feeling for a good argument...',
      p3: 'What sets us apart is our sense of structure. We know when an argument holds and when it lacks evidence. This intuition has grown over years — and it is your advantage.'
    },
    stats: {
      kicker: 'Numbers & Facts|In silence...',
      items: [
        { n: YEARS_ACTIVE, label: 'years quietly in the', suffix: 'background...' },
        { n: 3, label: 'locations in', suffix: 'Berlin, Vienna, Zurich...' },
        { n: 12400, label: 'papers accompanied', suffix: 'since 2011...' },
        { n: 47, label: 'academic', suffix: 'disciplines...' }
      ],
      tail: '...until\nsubmission.'
    },
    services: {
      kicker: 'Services|Precision that lasts.',
      title: 'Papers that convince',
      lead: 'Every academic paper is unique. That is why we do not offer templates but tailor-made guidance — from topic to final proof.',
      tabs: [
        { id: 1, tag: 'Degree', name: "Bachelor's & Master's", body: 'Whether a final Bachelor thesis or a Master thesis in a foreign language — we deliver structured, cleanly referenced drafts you can use as a foundation. Optional topic finding, exposé and outline. Every paper is tailored to your university, supervisor and personal writing style.' },
        { id: 2, tag: 'Doctorate', name: 'Dissertation & Habilitation', body: 'A dissertation is a marathon. We run it with you. From research question to methodology and discussion — our doctoral experts support you chapter by chapter, both empirically and theoretically. Statistical analyses in SPSS, R or Stata included.' },
        { id: 3, tag: 'Publication', name: 'Papers & Journal Articles', body: 'You have data but no time for the manuscript? We craft your research publication-ready — tailored to the target journal, with the correct citation style (APA, Harvard, Chicago, Vancouver) and the right reviewer tone. Peer-review ready in German and English.' }
      ]
    },
    authors: {
      kicker: 'Our Authors|When expertise speaks softly...',
      title: 'Fundamental. Expert. Familiar.',
      lead: 'At Silent Script no algorithm and no beginner writes. Our authors hold doctorates, habilitations or teach at renowned universities. They cover 47 fields — from medicine to law, from business to philosophy.',
      cards: [
        { field: 'Business & Law', name: 'Dr. iur. / Dr. rer. pol.', desc: 'Tax law, commercial law, corporate finance, controlling and economics.' },
        { field: 'Medicine & Life Science', name: 'Dr. med. / Dr. rer. nat.', desc: 'Clinical trials, pharmacology, molecular biology and nursing science.' },
        { field: 'Humanities & Social Science', name: 'Dr. phil. / Dr. rer. soc.', desc: 'Literary studies, sociology, psychology, education and political science.' },
        { field: 'Engineering & IT', name: 'Dr.-Ing. / Dr. rer. nat.', desc: 'Mechanical engineering, electrical engineering, data science, AI and software architecture.' }
      ]
    },
    process: {
      kicker: 'Process|Four quiet steps.',
      title: 'How we work',
      steps: [
        { n: '01', t: 'First conversation', d: 'You describe your topic, deadline and wishes. Free and non-binding.' },
        { n: '02', t: 'Author matching', d: 'We pick the right expert for your field from a range of specialist authors.' },
        { n: '03', t: 'Chapter delivery', d: 'You receive your paper in stages, comment on every passage and steer the course.' },
        { n: '04', t: 'Final proofing', d: 'Editing, plagiarism check and formal control — all included.' }
      ]
    },
    contact: {
      kicker: 'Contact|Let us start quietly.',
      title: 'Your request',
      lead: 'Tell us about your project. We reply within 24 hours — discreetly, by email, as you prefer.',
      f: { name: 'Name', email: 'Email', subject: 'Field / Type of work', message: 'Your message', send: 'Send request', sending: 'Sending...', ok: 'Thank you! We will reply within 24 hours.', err: 'Something went wrong. Please try again.' }
    },
    footer: {
      tag: 'Scholarship. Discreet. Founded.',
      col1: 'Silent Script',
      col2: 'Contact',
      col3: 'Legal',
      links: ['Imprint', 'Privacy', 'Terms'],
      copy: '© 2027 Silent Script — All rights reserved.'
    }
  }
};
