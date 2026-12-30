
import React, { useState } from 'react';
import {
  Menu, X, ArrowUpRight, BookOpen, GraduationCap, Microscope,
  Globe, FileText, ClipboardCheck, ShieldCheck, MessageCircle,
  Mail, Send, ExternalLink, Star, CheckCircle2
} from 'lucide-react';

const EMAIL = 'saratech2023@gmail.com';
const WA = '918668100785';

const wa = (msg = 'Hello ST Research Academy. I would like to know about your research services.') =>
  `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const services = [
  {
    icon: FileText,
    title: 'Article Writing & Development',
    desc: 'Research article planning, structuring, language refinement, journal formatting and submission-readiness support.',
    details: 'For Engineering, Arts, Humanities, Science, Commerce, Management, Medical and Health Sciences, and Law scholars.'
  },
  {
    icon: BookOpen,
    title: 'Thesis & Dissertation Support',
    desc: 'Guidance for proposal development, chapter organisation, methodology presentation, analysis and final formatting.',
    details: 'For UG, PG, M.Phil. (where applicable), doctoral and postdoctoral researchers across all disciplines.'
  },
  {
    icon: GraduationCap,
    title: 'Research Proposal & Synopsis',
    desc: 'Topic refinement, research questions, objectives, hypotheses, scope and proposal structure.'
  },
  {
    icon: Microscope,
    title: 'Research Methodology & Implementation',
    desc: 'Methodology planning, dataset guidance, statistical analysis planning and implementation consultation.'
  },
  {
    icon: Globe,
    title: 'Journal Selection & Publication Guidance',
    desc: 'Scope matching, journal-policy checks, formatting, submission preparation and revision guidance.'
  },
  {
    icon: ShieldCheck,
    title: 'Similarity & Manuscript Readiness Check',
    desc: 'Similarity-report interpretation, citation checks, paraphrasing guidance and academic-integrity review.'
  },
  {
    icon: ClipboardCheck,
    title: 'Editing, Proofreading & Formatting',
    desc: 'Language editing, reference consistency, tables, figures, templates and style compliance.'
  },
  {
    icon: Star,
    title: 'Research Training & Workshops',
    desc: 'Research skills, academic writing, reference tools, data analysis and publication-awareness programmes.'
  }
];

const disciplines = [
  'Engineering & Technology',
  'Arts & Humanities',
  'Science',
  'Computer Science & IT',
  'Commerce & Management',
  'Medical & Health Sciences',
  'Law',
  'Education & Social Sciences',
  'Interdisciplinary Research'
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  discipline: '',
  service: '',
  message: ''
};

function App() {
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState('');
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Opens the visitor's configured email application.
  const submit = (e) => {
    e.preventDefault();

    const subject = 'ST Research Academy - Research Service Enquiry';

    const body = `
ST RESEARCH ACADEMY ENQUIRY

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Discipline: ${form.discipline}
Service: ${form.service}

Research Requirement:
${form.message}
    `;

    const mailtoLink =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

    setSent(true);
  };

  const open = (type) => {
    setModal(type);
    setSent(false);
  };

  return (
    <div className="app">

      <div className="stars" aria-hidden="true"></div>

      {/* NAVIGATION */}
      <header className="nav">

        <a className="brand" href="#home">
          <img
            src="/phoenix-emblem.png"
            alt="ST Research Academy Phoenix Emblem"
          />

          <span>
            <b>ST RESEARCH ACADEMY</b>
            <small>Research. Discover. Innovate.</small>
          </span>
        </a>

        <button
          className="menuBtn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <X /> : <Menu />}
        </button>

        <nav className={menu ? 'navlinks show' : 'navlinks'}>

          {['Home', 'About', 'Services', 'Journal Guide', 'Contact'].map(x => (
            <a
              key={x}
              href={'#' + x.toLowerCase().replace(' ', '-')}
              onClick={() => setMenu(false)}
            >
              {x}
            </a>
          ))}

          <button
            className="navCta"
            onClick={() => open('apply')}
          >
            Apply for Support <ArrowUpRight size={16} />
          </button>

        </nav>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">

          <div className="heroCopy">

            <div className="eyebrow">
              <span></span> YOUR RESEARCH, OUR GUIDANCE
            </div>

            <h1>
              Ideas take flight.<br />
              <em>Research finds its wings.</em>
            </h1>

            <p>
              Academic research guidance and scholarly support for every
              discipline — from the first research idea to a
              submission-ready manuscript.
            </p>

            <div className="heroActions">

              <button
                className="primary"
                onClick={() => open('apply')}
              >
                Start your research journey <ArrowUpRight size={17} />
              </button>

              <a className="secondary" href="#services">
                Explore our services
              </a>

            </div>

            <div className="heroNote">
              <span>✦</span> Ethical guidance · Discipline-inclusive · Scholar-focused
            </div>

          </div>

          <div className="heroArt">

            <div className="orbit orbit1"></div>
            <div className="orbit orbit2"></div>

            <img
              src="/phoenix-emblem.png"
              alt="Golden and blue phoenix emblem of ST Research Academy"
            />

            <div className="artTag">
              RISE THROUGH RESEARCH
            </div>

          </div>

        </section>

        {/* DISCIPLINE STRIP */}
        <section className="trustStrip">
          <span>SUPPORT FOR</span>

          {[
            'Engineering',
            'Arts & Humanities',
            'Science',
            'Medical',
            'Law',
            'Management'
          ].map(x => (
            <b key={x}>{x}</b>
          ))}

        </section>

        {/* ABOUT */}
        <section className="section about" id="about">

          <div className="sectionLabel">
            01 / ABOUT THE ACADEMY
          </div>

          <div className="split">

            <div>
              <h2>
                Research support that respects <em>every discipline.</em>
              </h2>
            </div>

            <div>

              <p>
                ST Research Academy is a research-support initiative
                for scholars, faculty members and independent researchers.
                We help organise ideas, strengthen academic presentation
                and navigate research and publication processes with clarity.
              </p>

              <p>
                Our approach is collaborative: the researcher remains
                the author and decision-maker. We provide guidance,
                editing, technical consultation and learning support
                while upholding academic integrity.
              </p>

              <a className="textLink" href="#contact">
                Talk to our team <ArrowUpRight size={16} />
              </a>

            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section className="section services" id="services">

          <div className="sectionLabel">
            02 / WHAT WE DO
          </div>

          <div className="sectionHead">

            <h2>
              One academy.<br />
              <em>Complete research guidance.</em>
            </h2>

            <p>
              Choose the support you need. Each service can be discussed
              and scoped according to your discipline, institution and
              research requirements.
            </p>

          </div>

          <div className="serviceGrid">

            {services.map((s, i) => {
              const Icon = s.icon;

              return (
                <article className="serviceCard" key={s.title}>

                  <div className="serviceTop">
                    <span>0{i + 1}</span>
                    <Icon size={23} />
                  </div>

                  <h3>{s.title}</h3>

                  <p>{s.desc}</p>

                  <small>
                    {s.details ||
                      'Personalised academic support based on your research requirements.'}
                  </small>

                  <button
                    onClick={() => {
                      setForm({ ...form, service: s.title });
                      open('process');
                    }}
                  >
                    Enquire about this service <ArrowUpRight size={15} />
                  </button>

                </article>
              );
            })}

          </div>

        </section>

        {/* DISCIPLINES */}
        <section className="disciplineBand">

          <div>

            <div className="sectionLabel">
              ALL FIELDS WELCOME
            </div>

            <h2>
              Your field. Your questions.<br />
              <em>Research with direction.</em>
            </h2>

          </div>

          <div className="disciplineList">

            {disciplines.map(d => (
              <span key={d}>
                <CheckCircle2 size={15} />
                {d}
              </span>
            ))}

          </div>

        </section>

        {/* APPLICATION PATHWAYS */}
        <section className="section pathways">

          <div className="sectionLabel">
            03 / TWO WAYS TO BEGIN
          </div>

          <h2>
            Choose how you want to <em>move forward.</em>
          </h2>

          <div className="pathGrid">

            <article>

              <span className="pathNum">A</span>

              <h3>Apply independently</h3>

              <p>
                Looking for a journal or publisher? Explore journal
                directories and apply directly through the official
                journal or publisher website. Verify fees, scope,
                peer-review policy and indexing before submission.
              </p>

              <a
                className="primary small"
                href="https://doaj.org/"
                target="_blank"
                rel="noreferrer"
              >
                Explore DOAJ journals <ExternalLink size={15} />
              </a>

              <a
                className="textLink"
                href="https://thinkchecksubmit.org/"
                target="_blank"
                rel="noreferrer"
              >
                Check a journal before submitting <ExternalLink size={14} />
              </a>

            </article>

            <article className="featuredPath">

              <span className="pathNum">B</span>

              <h3>Process your work with ST Academy</h3>

              <p>
                Want guidance with journal shortlisting, manuscript
                preparation, formatting, similarity-report interpretation
                or submission readiness? Send your details to our team
                for an initial discussion.
              </p>

              <button
                className="primary small"
                onClick={() => open('process')}
              >
                Request academy assistance <ArrowUpRight size={15} />
              </button>

              <small className="disclaimer">
                We do not guarantee acceptance or publication.
                Editorial decisions remain with journals.
              </small>

            </article>

          </div>

        </section>

        {/* JOURNAL GUIDE */}
        <section className="section journal" id="journal-guide">

          <div className="sectionLabel">
            04 / JOURNAL DISCOVERY
          </div>

          <div className="sectionHead">

            <h2>
              Find a suitable journal.<br />
              <em>Check before you submit.</em>
            </h2>

            <p>
              Publication charges vary by journal, article type and
              access model. A journal with no mandatory APC may still
              have optional open-access or other fees. Always confirm
              the current official fee schedule.
            </p>

          </div>

          <div className="journalCards">

            <a href="https://doaj.org/" target="_blank" rel="noreferrer">
              <b>DOAJ</b>
              <span>
                Discover open-access journals; filter by subject and
                fee information where available.
              </span>
              <u>Search journals <ExternalLink size={13} /></u>
            </a>

            <a
              href="https://www.ncbi.nlm.nih.gov/pmc/journals/"
              target="_blank"
              rel="noreferrer"
            >
              <b>PubMed Central</b>
              <span>
                Explore participating biomedical and life-science
                journals and their policies.
              </span>
              <u>Browse journals <ExternalLink size={13} /></u>
            </a>

            <a href="https://journals.plos.org/" target="_blank" rel="noreferrer">
              <b>PLOS Journals</b>
              <span>
                Review journal scopes and official publication-fee
                and waiver information.
              </span>
              <u>View journals <ExternalLink size={13} /></u>
            </a>

            <a
              href="https://www.springer.com/gp/open-access"
              target="_blank"
              rel="noreferrer"
            >
              <b>Springer Nature Open Access</b>
              <span>
                Check open-access options, institutional agreements
                and journal-specific charges.
              </span>
              <u>Explore options <ExternalLink size={13} /></u>
            </a>

          </div>

          <p className="note">
            Important: These are journal-discovery and publisher
            resources, not a claim that every title is low-cost.
            We will only list specific low-fee journals after checking
            the current official APC, scope and indexing status.
          </p>

        </section>

        {/* SIMILARITY CHECK */}
        <section className="similarity">

          <div>

            <div className="sectionLabel">
              05 / MANUSCRIPT CHECK
            </div>

            <h2>
              Make your manuscript <em>submission-ready.</em>
            </h2>

            <p>
              Request similarity-checking assistance, citation review
              and guidance to interpret a similarity report.
              A similarity percentage alone does not determine plagiarism;
              every matched source needs academic review.
            </p>

          </div>

          <button
            className="primary"
            onClick={() => {
              setForm({
                ...form,
                service: 'Similarity checking and report interpretation'
              });
              open('process');
            }}
          >
            Request a similarity check <ArrowUpRight size={16} />
          </button>

        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">

          <div className="sectionLabel">
            06 / CONTACT
          </div>

          <div className="contactGrid">

            <div>

              <h2>
                Let's move your<br />
                <em>research forward.</em>
              </h2>

              <p>
                Tell us what you are working on. Our team can discuss
                the appropriate support, expected scope and next steps.
              </p>

              <div className="contactWays">

                <a
                  href={wa('Hello ST Research Academy. I would like to discuss research support.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle />
                  WhatsApp enquiry
                  <ArrowUpRight size={15} />
                </a>

                <a href={`mailto:${EMAIL}`}>
                  <Mail />
                  {EMAIL}
                  <ArrowUpRight size={15} />
                </a>

              </div>

            </div>

            {/* CONTACT FORM */}
            <form className="contactForm" onSubmit={submit}>

              <h3>Send an enquiry</h3>

              <div className="two">

                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                />

                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  placeholder="Email address"
                />

              </div>

              <div className="two">

                <input
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  placeholder="WhatsApp / phone"
                />

                <select
                  name="discipline"
                  value={form.discipline}
                  onChange={update}
                >
                  <option value="">Select discipline</option>

                  {disciplines.map(d => (
                    <option key={d}>{d}</option>
                  ))}

                </select>

              </div>

              <select
                name="service"
                value={form.service}
                onChange={update}
              >
                <option value="">Select service</option>

                {services.map(s => (
                  <option key={s.title}>{s.title}</option>
                ))}

              </select>

              <textarea
                required
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Briefly describe your research requirement..."
              />

              <button className="primary" type="submit">
                Send enquiry <Send size={15} />
              </button>

              {sent && (
                <small>
                  Your email application should open with the enquiry
                  details. Please review and send the email from your
                  email application.
                </small>
              )}

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <div className="footerBrand">

          <img
            src="/phoenix-emblem.png"
            alt="ST Research Academy Phoenix"
          />

          <span>
            <b>ST RESEARCH ACADEMY</b>
            <small>Research. Discover. Innovate.</small>
          </span>

        </div>

        <p>
          Academic research guidance across disciplines.
          Built on integrity, clarity and collaboration.
        </p>

        <div className="footerLinks">

          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#journal-guide">Journal guide</a>
          <a href="#contact">Contact</a>
          <a href={wa()} target="_blank" rel="noreferrer">WhatsApp</a>

        </div>

        <small>
          © {new Date().getFullYear()} ST Research Academy. All rights reserved.
        </small>

        <small>
          Powered by ST Research Consultancy
        </small>

      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="waFloat"
        href={wa()}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact ST Research Academy on WhatsApp"
      >
        <MessageCircle />
      </a>

      {/* APPLICATION / PROCESSING MODAL */}
      {modal && (

        <div
          className="modalShade"
          onClick={() => setModal('')}
        >

          <div
            className="modal"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="close"
              onClick={() => setModal('')}
            >
              <X />
            </button>

            <div className="sectionLabel">
              {modal === 'apply'
                ? 'SCHOLAR APPLICATION'
                : 'ACADEMY PROCESSING REQUEST'}
            </div>

            <h2>
              {modal === 'apply'
                ? 'Apply for research support'
                : 'Work with ST Research Academy'}
            </h2>

            <p>
              {modal === 'apply'
                ? 'Share your academic details and the support you are looking for.'
                : 'Tell us what you would like our team to review or support. We will discuss scope and next steps.'}
            </p>

            <form onSubmit={submit}>

              <input
                required
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Full name"
              />

              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="Email address"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="WhatsApp / phone"
              />

              <select
                name="discipline"
                value={form.discipline}
                onChange={update}
              >
                <option value="">Select discipline</option>

                {disciplines.map(d => (
                  <option key={d}>{d}</option>
                ))}

              </select>

              <select
                name="service"
                value={form.service}
                onChange={update}
              >
                <option value="">Select required service</option>

                {services.map(s => (
                  <option key={s.title}>{s.title}</option>
                ))}

              </select>

              <textarea
                required
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Research title / requirement / target journal..."
              />

              <button className="primary" type="submit">
                Continue by email <Send size={15} />
              </button>

              {sent && (
                <small>
                  Your email application should open. Please review
                  and send the enquiry.
                </small>
              )}

              <a
                className="waModal"
                href={wa(
                  `Hello ST Research Academy. I want to ${
                    modal === 'apply'
                      ? 'apply for research support'
                      : 'request processing assistance'
                  }.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                Or continue through WhatsApp <ArrowUpRight size={14} />
              </a>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
