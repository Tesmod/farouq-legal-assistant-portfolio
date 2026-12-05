import { credentials, services } from "@/content/siteContent";
import { Icon } from "./Icons";
import { PPStamp } from "./Hero";
import { Marginalia, Reveal, Section, Stamp, card } from "./primitives";

export function Credentials() {
  const { practicePanther: pp, clio } = credentials;
  return (
    <Section id="credentials" docket="FILE 02 / CREDENTIALS" tone="ink" labelledBy="cred-title">
      <Reveal><h2 id="cred-title" className="max-w-2xl text-[clamp(2rem,3vw+1rem,3.25rem)]">Certified in the tools <em className="text-gold">your practice</em> runs on.</h2></Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <article className={`${card} grid h-full gap-6 bg-raised p-7 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center`}>
            <Stamp rotate={-3}><PPStamp size={160} /></Stamp>
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 bg-success px-2.5 py-1 notch-sm docket text-parchment">
                <Icon name="seal" className="h-4 w-4" /> {pp.status}
              </p>
              <h3 className="mt-4 text-2xl">{pp.name}</h3>
              <p className="docket mt-1 text-mist">Issued {pp.issued}</p>
              <p className="mt-4 text-mist">{pp.summary}</p>
              <a href={pp.verifyUrl} target="_blank" rel="noreferrer" className="sweep mt-4 inline-flex min-h-11 items-center gap-2 py-2 pr-3 text-gold">
                Verify credential <Icon name="external" className="h-4 w-4" />
              </a>
              <Marginalia className="ml-3 hidden sm:inline">Verified.</Marginalia>
            </div>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className={`${card} h-full bg-raised p-7`}>
            <div className="flex items-center gap-4">
              <Stamp rotate={3}>
                <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full border-2 border-gold p-1 text-gold">
                  <div className="grid h-full w-full place-items-center rounded-full border border-gold text-center">
                    <span className="font-display text-base italic leading-tight">Clio<br /><span className="docket text-[9px] not-italic">Certified</span></span>
                  </div>
                </div>
              </Stamp>
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 bg-success px-2.5 py-1 notch-sm docket text-parchment"><Icon name="seal" className="h-4 w-4" /> {clio.status}</p>
                <h3 className="mt-3 text-xl">{clio.name}</h3>
                <p className="docket mt-1 text-mist">Issued {clio.issued}</p>
              </div>
            </div>
            <p className="mt-5 text-mist">{clio.summary}</p>
            <a href={clio.verifyUrl} target="_blank" rel="noreferrer" className="sweep mt-4 inline-flex min-h-11 items-center gap-2 py-2 pr-3 text-gold">
              Verify credential <Icon name="external" className="h-4 w-4" />
            </a>
          </article>
        </Reveal>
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
