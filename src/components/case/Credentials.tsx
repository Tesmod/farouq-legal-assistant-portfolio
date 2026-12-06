import { credentials, services } from "@/content/siteContent";
import { Icon } from "./Icons";
import { ClioStamp, MyCaseStamp, PPStamp } from "./Hero";
import { Marginalia, Reveal, Section, Stamp, card } from "./primitives";

type Cert = { name: string; status: string; issued: string; summary: string; verifyUrl: string; certificate: string };

function Certificate({ cert }: { cert: Cert }) {
  const isPdf = cert.certificate.toLowerCase().endsWith(".pdf");
  if (!cert.certificate) {
    return (
      <div className="notch grid aspect-[4/3] w-full place-items-center border border-dashed border-gold-soft p-4 text-center">
        <div>
          <Icon name="document" className="mx-auto h-7 w-7 text-gold" />
          <p className="docket mt-2 text-mist">Certificate</p>
          <p className="mt-1 text-xs text-mist">[Add certificate file]</p>
        </div>
      </div>
    );
  }
  return (
    <a href={cert.certificate} target="_blank" rel="noreferrer" className="notch block w-full overflow-hidden border border-gold-soft bg-parchment" aria-label={`View ${cert.name} certificate`}>
      {isPdf ? (
        <div className="grid aspect-[4/3] place-items-center text-slate"><div className="text-center"><Icon name="document" className="mx-auto h-8 w-8" /><p className="docket mt-2">View certificate</p></div></div>
      ) : (
        <img src={cert.certificate} alt={`${cert.name} certificate`} loading="lazy" className="aspect-[4/3] w-full object-contain" />
      )}
    </a>
  );
}

export function Credentials() {
  const { practicePanther: pp, clio, myCase } = credentials;
  const items: { cert: Cert; stamp: React.ReactNode }[] = [
    { cert: pp, stamp: <PPStamp size={110} /> },
    { cert: clio, stamp: <ClioStamp size={110} /> },
    { cert: myCase, stamp: <MyCaseStamp size={110} /> },
  ];
  return (
    <Section id="credentials" docket="FILE 02 / CREDENTIALS" tone="ink" labelledBy="cred-title">
      <Reveal><h2 id="cred-title" className="max-w-2xl text-[clamp(2rem,3vw+1rem,3.25rem)]">Certified in the tools <em className="text-gold">your practice</em> runs on.</h2></Reveal>
      <div className="mt-12 grid gap-6">
        {items.map(({ cert, stamp }, i) => (
          <Reveal key={cert.name} delay={0.08 * i}>
            <article className={`${card} grid gap-6 bg-raised p-6 sm:p-7 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,16rem)] md:items-center`}>
              <Stamp rotate={i % 2 ? 3 : -3}>{stamp}</Stamp>
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 bg-success px-2.5 py-1 notch-sm docket text-parchment"><Icon name="seal" className="h-4 w-4" /> {cert.status}</p>
                <h3 className="mt-3 text-2xl">{cert.name}</h3>
                <p className="docket mt-1 text-mist">Issued {cert.issued}</p>
                <p className="mt-3 text-mist">{cert.summary}</p>
                <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="sweep mt-3 inline-flex min-h-11 items-center gap-2 py-2 pr-3 text-gold">
                  Verify credential <Icon name="external" className="h-4 w-4" />
                </a>
                {i === 0 && <Marginalia className="ml-3 hidden sm:inline">Verified.</Marginalia>}
              </div>
              <Certificate cert={cert} />
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <h3 className="docket mt-14 text-mist">Tools I work in</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {credentials.tools.map((t) => <li key={t} className="notch-sm border border-gold-soft px-3 py-1.5 text-sm text-parchment">{t}</li>)}
        </ul>
      </Reveal>

      <div id="services" className="mt-20">
        <Reveal><h3 className="text-3xl">What I handle</h3></Reveal>
        <ol className="mt-8 border-t border-gold-soft">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.08 * i}>
              <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-gold-soft py-5 md:grid-cols-[3rem_auto_minmax(0,16rem)_minmax(0,1fr)] md:items-center">
                <span className="docket hidden text-mist md:block">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={s.icon} className="h-7 w-7 text-gold" />
                <div className="min-w-0 md:contents">
                  <p className="font-display text-xl">{s.title}</p>
                  <p className="text-mist">{s.outcome}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
