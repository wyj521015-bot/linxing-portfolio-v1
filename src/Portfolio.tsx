import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Image as ImageIcon, Menu, Play, X } from "lucide-react";
import {
  capabilityCards,
  caseSnapshotCards,
  contactChannels,
  copy,
  experienceHighlights,
  heroActions,
  Language,
  media,
  navigation,
  personalTags,
  profile,
  projectCards,
} from "./content";
import { ScrollRevealText } from "./components/ScrollRevealText";
import { WordsPullUp } from "./components/WordsPullUp";

const ease = [0.16, 1, 0.3, 1] as const;
const cardEase = [0.22, 1, 0.36, 1] as const;

function LanguageToggle({ language, onChange }: { language: Language; onChange: (language: Language) => void }) {
  return (
    <div className="editorial-language" aria-label="Language selector">
      <button type="button" aria-pressed={language === "zh"} onClick={() => onChange("zh")}>
        中
      </button>
      <span>/</span>
      <button type="button" aria-pressed={language === "en"} onClick={() => onChange("en")}>
        EN
      </button>
    </div>
  );
}

function EditorialHeader({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="editorial-header">
      <a className="editorial-brand" href="#hero" aria-label={`${profile.name} home`}>
        {profile.mark}
      </a>
      <nav className="editorial-nav" aria-label={language === "zh" ? "主导航" : "Main navigation"}>
        {navigation.map((item) => (
          <a key={item.label.en} href={item.href}>
            {item.label[language]}
          </a>
        ))}
      </nav>
      <div className="editorial-header-right">
        <LanguageToggle language={language} onChange={onLanguageChange} />
        <button
          className="editorial-menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            className="editorial-mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {navigation.map((item) => (
              <a key={item.label.en} href={item.href} onClick={() => setOpen(false)}>
                {item.label[language]}
              </a>
            ))}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function EditorialHero({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const reduceMotion = useReducedMotion();
  const focusLines = copy.hero.focus[language].split(" · ");

  return (
    <section id="hero" className="editorial-hero">
      <EditorialHeader language={language} onLanguageChange={onLanguageChange} />
      <div className="editorial-hero-stage">
        <div className="editorial-hero-frame">
          <div className="editorial-hero-media">
            <img
              src={media.heroImage}
              alt={
                language === "zh"
                  ? "Linxing 在温暖昏暗的创作工作室中整理电商与 AI 项目"
                  : "Linxing working on e-commerce and AI projects in a warm, low-lit studio"
              }
            />
            <div className="noise-overlay absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay" />
            <div className="editorial-media-shade" />
            <div className="editorial-play-note">
              <span className="editorial-play-icon">
                <Play size={12} fill="currentColor" />
              </span>
              <span>{copy.hero.note[language]}</span>
            </div>
          </div>

          <motion.div
            className="editorial-hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            <div>
              <p className="editorial-role-zh">{profile.name}</p>
              <p className="editorial-role-en">{copy.hero.eyebrow[language]}</p>
            </div>
            <span className="editorial-rule" />
            <h1>
              {focusLines.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < focusLines.length - 1 ? <br /> : null}
                </span>
              ))}
            </h1>
            <p className="editorial-hero-description">{copy.hero.description[language]}</p>
            <div className="editorial-hero-actions">
              {heroActions.map((action) => (
                <a key={action.label.en} href={action.href}>
                  <span>{action.label[language]}</span>
                  <ArrowRight size={14} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="editorial-logo-lockup" aria-label={`${profile.mark} ${profile.name}`}>
          <WordsPullUp text={profile.mark} className="editorial-lx" />
          <motion.span
            className="editorial-name"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
          >
            {profile.name}
          </motion.span>
        </div>
      </div>
    </section>
  );
}

function EditorialAbout({ language }: { language: Language }) {
  const otherLanguage: Language = language === "zh" ? "en" : "zh";

  return (
    <section id="about" className="editorial-about">
      <div className="editorial-about-left">
        <div>
          <h2>{copy.about.title[language]}</h2>
          <span className="editorial-short-rule" />
        </div>
        <p className="editorial-manifesto">
          {copy.about.manifesto[language].map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>

      <div id="about-copy" className="editorial-about-copy">
        <p className="editorial-intro">{copy.about.paragraphs[language][0]}</p>
        <ScrollRevealText text={copy.about.paragraphs[language][1]} />
        <p>{copy.about.paragraphs[language][2]}</p>
        <p>{copy.about.paragraphs[language][3]}</p>
        <div className="editorial-secondary-copy" aria-label={otherLanguage === "zh" ? "中文简介" : "English introduction"}>
          <p>{copy.about.paragraphs[otherLanguage][0]}</p>
        </div>
      </div>
    </section>
  );
}

function EditorialTags({ language }: { language: Language }) {
  return (
    <section className="editorial-tags" aria-label={language === "zh" ? "个人标签" : "Profile tags"}>
      <p>{language === "zh" ? "个人标签" : "Profile tags"}</p>
      <div>
        {personalTags[language].map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </section>
  );
}

function CapabilityCard({
  capability,
  index,
  language,
}: {
  capability: (typeof capabilityCards)[number];
  index: number;
  language: Language;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      ref={ref}
      className="editorial-capability-card"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, delay: index * 0.08, ease: cardEase }}
    >
      <span>{capability.number}</span>
      <h3>{capability.title[language]}</h3>
      <p>{capability.description[language]}</p>
    </motion.article>
  );
}

function EditorialCapabilities({ language }: { language: Language }) {
  return (
    <section id="capabilities" className="editorial-capabilities">
      <div className="editorial-section-heading">
        <h2>{copy.capabilities.title[language]}</h2>
        <p>{copy.capabilities.intro[language]}</p>
      </div>
      <div className="editorial-capability-grid">
        {capabilityCards.map((capability, index) => (
          <CapabilityCard key={capability.number} capability={capability} index={index} language={language} />
        ))}
      </div>
    </section>
  );
}

function EditorialExperience({ language }: { language: Language }) {
  return (
    <section id="experience" className="editorial-experience">
      <div className="editorial-experience-heading">
        <p>{copy.experience.label[language]}</p>
        <h2>{copy.experience.title[language]}</h2>
      </div>
      <ol className="editorial-experience-list">
        {experienceHighlights.map((item, index) => (
          <li key={item.en}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{item[language]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function EditorialProjectCard({
  project,
  index,
  language,
}: {
  project: (typeof projectCards)[number];
  index: number;
  language: Language;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();
  const mediaFirst = index % 2 === 1;

  const mediaBlock = (
    <div className="editorial-card-media">
      <img src={project.media} alt="" loading="lazy" />
      <div className="editorial-card-shade" />
    </div>
  );

  const copyBlock = (
    <div className="editorial-card-copy">
      <span className="editorial-card-number">{project.number}</span>
      <h3>{project.title[language]}</h3>
      <Check size={14} strokeWidth={2} />
      <p>{project.description[language]}</p>
    </div>
  );

  return (
    <motion.article
      ref={ref}
      className="editorial-feature-card"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={inView ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.8, delay: index * 0.12, ease: cardEase }}
    >
      {mediaFirst ? mediaBlock : copyBlock}
      {mediaFirst ? copyBlock : mediaBlock}
    </motion.article>
  );
}

function EditorialProjects({ language }: { language: Language }) {
  return (
    <section id="projects" className="editorial-features">
      <h2>{copy.projects.title[language]}</h2>
      <div id="project-grid" className="editorial-feature-grid">
        {projectCards.map((project, index) => (
          <EditorialProjectCard key={project.number} project={project} index={index} language={language} />
        ))}
      </div>
    </section>
  );
}

function EditorialCaseSnapshots({ language }: { language: Language }) {
  return (
    <section id="case-snapshots" className="editorial-cases">
      <div className="editorial-section-heading">
        <h2>{copy.caseSnapshots.title[language]}</h2>
        <p>{copy.caseSnapshots.intro[language]}</p>
      </div>
      <div className="editorial-case-grid">
        {caseSnapshotCards.map((item) => (
          <article key={item.number} className="editorial-case-card">
            <div className="editorial-case-placeholder" aria-label={copy.caseSnapshots.placeholder[language]}>
              <ImageIcon size={22} strokeWidth={1.2} />
              <span>{copy.caseSnapshots.placeholder[language]}</span>
            </div>
            <div className="editorial-case-copy">
              <span>{item.number}</span>
              <h3>{item.title[language]}</h3>
              <p>{item.description[language]}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="editorial-credibility-note">{copy.caseSnapshots.credibility[language]}</p>
    </section>
  );
}

function EditorialContact({ language }: { language: Language }) {
  return (
    <section id="contact" className="editorial-contact">
      <div className="editorial-contact-heading">
        <p>{copy.contact.eyebrow[language]}</p>
        <h2>{copy.contact.title[language]}</h2>
        <span className="editorial-short-rule" />
        <p>{copy.contact.intro[language]}</p>
      </div>
      <div className="editorial-contact-body">
        <dl className="editorial-contact-list">
          {contactChannels.map((channel) => (
            <div key={channel.label.en}>
              <dt>{channel.label[language]}</dt>
              <dd>{channel.value[language]}</dd>
            </div>
          ))}
        </dl>
        <div className="editorial-contact-actions">
          <button type="button" disabled title={contactChannels[0].value[language]}>
            <span>{copy.contact.actions.contact[language]}</span>
            <ArrowRight size={14} />
          </button>
          <a href="#case-snapshots">
            <span>{copy.contact.actions.content[language]}</span>
            <ArrowRight size={14} />
          </a>
          <a href="#projects">
            <span>{copy.contact.actions.workflow[language]}</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
      <footer id="footer" className="editorial-footer">
        <div>
          <p>{copy.footer.text[language]}</p>
          <p className="editorial-contact-note">
            {language === "zh" ? "联系方式和公开主页均为待替换占位内容。" : "Contact details and public profiles are placeholders."}
          </p>
        </div>
        <a href="#hero">{language === "zh" ? "返回顶部 ↑" : "Back to top ↑"}</a>
      </footer>
    </section>
  );
}

export function Portfolio() {
  const [language, setLanguage] = useState<Language>("zh");

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = `${profile.name} / ${profile.mark} — ${copy.hero.eyebrow[language]}`;
  }, [language]);

  return (
    <main className="editorial-page">
      <EditorialHero language={language} onLanguageChange={setLanguage} />
      <EditorialAbout language={language} />
      <EditorialTags language={language} />
      <EditorialCapabilities language={language} />
      <EditorialExperience language={language} />
      <EditorialProjects language={language} />
      <EditorialCaseSnapshots language={language} />
      <EditorialContact language={language} />
    </main>
  );
}
