import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
//import portrait from "./pixil-frame-0.png";

type Link = {
  label: string;
  text: string;
  href: string;
  download?: boolean;
};

type Point = string | { label: string; text: string; href?: string };

type Section = {
  title: string;
  href?: string;
  // Extra links shown after the title, separated by " | "
  titleLinks?: { text: string; href: string }[];
  meta?: string;
  summary?: string;
  pointsHeading?: string;
  points?: Point[];
  stack: string[];
};

type Group = {
  heading: string;
  sections: Section[];
};

type Project = {
  id: string;
  label: string;
  summary: ReactNode | ReactNode[];
  stack: string[];
  links?: Link[];
  image?: { src: string; alt: string };
  sections?: Section[];
  groups?: Group[];
  content?: ReactNode;
};

const projects: Project[] = [
  {
    id: "welcome",
    label: "Welcome!",
    summary: (
      <>
        Hi! I’m R.M. Harris. I’m a coder and an artist. I spent three years working as
        a software engineer in a Fortune 500 company, and currently I work as a
        founding product engineer on the Art-Tech startup{" "}
        <a href="https://www.voxxypresents.com/about" target="_blank" rel="noreferrer">
          Voxxy
        </a>
        . Most recently, I sent up user payment on{" "}
        <a href="https://voxxyart.com/" target="_blank" rel="noreferrer">
          Art Wall
        </a>, our initiative to
        allow artist to sell in third spaces. This is my playground for learning
        the most in-demand skills, as well as having fun. Let’s work together :)
      </>
    ),
    stack: [],
    
    //image: { src: portrait, alt: "Pixel art portrait of Rebecca" },
    // On phones the side column is just a header, so the icons show here instead
    content: (
      <>
        <Carousel
          slides={[
            {
              src: "/carousel/voxxy-home.jpg",
              alt: "Voxxy homepage: “Every show should at least break even” for organizers and “You create, we handle the rest” for artists",
              href: "https://www.voxxypresents.com/",
            },
            {
              src: "/carousel/voxxy-art-wall.jpg",
              alt: "Voxxy Art Wall: a map of New York cafés hanging work by local artists, with pieces for sale",
              href: "https://voxxyart.com/",
            },
            {
              src: "/carousel/library-of-alexandria.jpg",
              alt: "Library of Alexandria game: checking scrolls marked real or fake against an AI-written essay on Plato, Aristotle and Diogenes",
              href: "https://libraryofalexandria-psi.vercel.app/",
            },
          ]}
        />
        <div className="social-mobile">
          <SocialLinks />
        </div>
      </>
    ),
  },
  {
    id: "skills",
    label: "Skills",
    summary:
      "Fullstack engineer with production experience in Java, Python and JavaScript. I integrate APIs, automate business workflows and use AI-assisted tools to ship faster, working across teams in Agile.",
    stack: [],
    links: [
      {
        label: "Resume",
        text: "Download my resume (PDF)",
        href: "/Rebecca_Harris_Fullstack_Resume_11_2026.pdf",
        download: true,
      },
    ],
    groups: [
      {
        heading: "Toolkit",
        sections: [
          {
            title: "Languages & Frameworks",
            stack: [
              "Java",
              "Python",
              "JavaScript",
              "SQL",
              "R",
              "Spring Boot",
              "Flask",
              "Pandas",
              "Ruby on Rails",
            ],
          },
          {
            title: "Cloud & Systems",
            stack: [
              "AWS (S3, EC2, Lambda)",
              "Google Cloud",
              "REST API design",
              "Distributed systems",
              "Event-driven architecture",
            ],
          },
          {
            title: "AI Tools",
            stack: ["Claude", "Copilot", "AI prompting"],
          },
          {
            title: "Payments",
            stack: ["Stripe", "Apple Pay", "Google Pay"],
          },
          {
            title: "Data & Reporting",
            stack: [
              "ETL/ELT",
              "Metadata standards",
              "Cataloging automation",
              "Tableau/BI",
              "Dashboards",
              "A/B testing",
              "Excel",
              "PowerPoint",
            ],
          },
          {
            title: "Monitoring & Testing",
            stack: [
              "JMeter",
              "Splunk",
              "Performance benchmarking",
              "Observability & alerting",
            ],
          },
          {
            title: "Governance & Risk",
            stack: ["Compliance workflows", "Audit readiness", "Issue management"],
          },
          {
            title: "Ways of Working",
            stack: [
              "Agile/Scrum",
              "Requirement gathering",
              "Cross-functional collaboration",
              "Documentation",
              "Mentoring",
              "ClickUp",
            ],
          },
        ],
      },
      {
        heading: "Experience",
        sections: [
          {
            title: "Founding Product Engineer \u00b7 Voxxy",
            href: "https://www.voxxypresents.com",
            meta: "New York Metropolitan Area \u00b7 Jul 2026 \u2013 Present",
            points: [
              "Interview independent artists and stakeholders to gather requirements and shape product decisions.",
              "Turn backlog ideas into sprint-ready user stories in ClickUp, with acceptance criteria and priorities, through refinement sessions with engineers.",
              "Researched payment options (Stripe, Apple Pay, Google Pay and Authorize.net) for early implementation.",
            ],
            stack: [],
          },
          {
            title: "Full Stack Developer \u00b7 Prudential Financial",
            meta: "Newark, NJ \u00b7 Jan 2026 \u2013 Jun 2026",
            points: [
              "Built and maintained production apps with JavaScript front ends and Python back-end services.",
              "Built cloud workflows on AWS with event-driven architecture, integrating APIs and backend processes to automate structured settlement operations.",
              "Sped up development and UI work with AI-assisted coding tools, including Claude.",
            ],
            stack: [],
          },
          {
            title: "Rotational Associate \u00b7 Prudential Financial",
            meta: "Newark, NJ \u00b7 2023 \u2013 2025",
            points: [
              {
                label: "Data Governance Engineer",
                text: "Built Python ingestion pipelines for financial datasets and boosted cataloging productivity 7\u00d7 through automation and metadata standards. Contributed to BI reporting whose insights correlated with an 8% quarter-over-quarter operating income lift.",
              },
              {
                label: "Security Development Engineer",
                text: "Built consistent authN/authZ patterns for global APIs across Japan and Brazil, benchmarked performance with JMeter and Splunk, and contributed to multi-region compliance architecture, including auditability and PII handling.",
              },
              {
                label: "Lead Management & CRM Engineer",
                text: "Designed and deployed a Spring Boot microservice integrating enterprise lead sources; its automated handoffs raised sales 18% per quarter. Improved REST API reliability through observability, instrumentation and alerting.",
              },
            ],
            stack: [],
          },
          {
            title: "Global Tech Intern \u00b7 Prudential Financial",
            meta: "Newark, NJ \u00b7 Jun 2022 \u2013 Aug 2022",
            points: [
              "Wrote testing scripts, helped debug backend services and documented coding standards and quality practices.",
            ],
            stack: [],
          },
        ],
      },
      {
        heading: "Education",
        sections: [
          {
            title: "B.S. Computer Science \u00b7 The College of New Jersey",
            meta: "Graduated May 2023",
            stack: [],
          },
        ],
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    summary: [
      "My background as a software developer has taught me the fundamentals of coding, agile development, API integration, cloud workflows on AWS, data pipelines and testing. As the tech world pivots to AI development, I've aimed to cover new AI skills through independent projects"
    ],
    stack: [],
    sections: [
      {
        title: "Library of Alexandria",
        titleLinks: [
          { text: "Play", href: "https://library-of-alexandria-swart.vercel.app/" },
          { text: "Github", href: "https://github.com/harrir11/Library_of_Alexandria" },
        ],
        summary: "LLM interactive game based on Gemini Notebook. You're starting your first day as an intern at the Library of Alexandra. Unfortunately, it's currently burning. Your boss won't let you leave until you fact check some scrolls for him. You must collect the right sources for your LLM to generate a thoughtful, balanced take. Your boss will generate his essay it with his LLM (he's too tired to write). Collect enough sources, escape with your life!",
        stack: ["LLM", "RAG"],
      }, 
      {
        title: "Art Safe",
        titleLinks: [
          { text: "View Page", href: "https://art-safe-list.vercel.app/tools/shieldfont" },
          { text: "Github", href: "https://github.com/harrir11/art-safe" },
        ],
        summary: "Compilation of resources to protect images, text, audio, and personal data from AI scraping and data theft.",
        stack: ["LLM", "Style Protection", "Anti-scraping", "Data sovereignty"],
      },
      {
        title: "How Data Centers Work",
        titleLinks: [
          { text: "View", href: "https://howdatacenterswork.vercel.app/" },
          { text: "Github", href: "https://github.com/harrir11/How_Data_Centers_Work" },
        ],
        summary: "An interactive explainer on what powers data centers in the US, UK and Australia, and how to make them greener.",
        stack: ["Django", "React", "Data Visualisation"],
      },
    ],
  },
  /*{
    id: "open-source",
    label: "Open Source",
    summary: [],
    stack: [],
    sections: [
      {
        title: "Green AI",
        summary:
          "As the AI Revolution expands, there is growing discourse about its impact on jobs and the environment. As an engineer (and a human on planet Earth), I wanted to learn about green AI. Through our work, we can reduce our environmental impact and build skills for an AI future.",
        pointsHeading: "Currently Working On",
        points: [
          {
            label: "Kepler",
            href: "https://github.com/sustainable-computing-io/kepler",
            text: "Sustainable computing using Go and Kubernetes.",
          },
          {
            label: "EcoLogits",
            href: "https://github.com/mlco2/ecologits",
            text: "EcoLogits tracks the energy consumption and environmental impacts of using generative AI models through APIs.",
          },
          {
            label: "Ethical Tech Collab",
            href: "https://ethical-tech-colab.github.io/website/",
            text: "A series of open source projects developed by NYU CGA in collaboration with Microsoft.",
          },
        ],
        stack: [],
      },
    ],
  }, */
  {
    id: "voxxy",
    label: "Voxxy",
    summary: [
      <>
        Voxxy is an event management and networking app for the art world. <strong>I currently work as a{" "}
        Product Engineer researching payment streams and AI user protection</strong>.
      </>,
      "Whether you\u2019re a professional artist, art producer or just an art appreciator: we\u2019ll take you!!",
    ],
    stack: [],
    links: [
      {
        label: "Waiting list",
        text: "voxxypresents.com/artists",
        href: "https://www.voxxypresents.com/artists",
      },
    ],
    
  },
  // {
    // id: "blog",
    // label: "Blog",
    // summary: "My Substack is coming soon.",
    // stack: [],
  // },
  {
    id: "sources",
    label: "Sources",
    summary:
      "This website was made using Claude. The pixel art and design choices were human-made.",
    stack: [],
    content: (
      <>
      <p>
        Fonts were sourced from Google Fonts:{" "}
        <a href="https://fonts.google.com/specimen/VT323" target="_blank" rel="noreferrer">
          VT323
        </a>{" "}
        for the pixel headings and{" "}
        <a href="https://fonts.google.com/specimen/Figtree" target="_blank" rel="noreferrer">
          Figtree
        </a>{" "}
        for the body text.
      </p>
      <p>
        The pixel-art coffee cup GIF is from{" "}
        <a
          href="https://giphy.com/gifs/pixelart-pixel-art-8bit-utfeiHQ7CcpyRtXla6"
          target="_blank"
          rel="noreferrer"
        >
          GIPHY
        </a>
        .
      </p>
      <p>
        The pixel-art cat GIF is from{" "}
        <a
          href="https://giphy.com/gifs/hoppip-cat-hoppip-pixel-7Cr71vflxfGFO"
          target="_blank"
          rel="noreferrer"
        >
          GIPHY
        </a>
        .
      </p>
      <p>
        The framed V icon for Voxxy Art Wall is based on a frame drawing by Elijah Browne.
      </p>
      <p>
        Music: &ldquo;Pretty Please&rdquo; by Rebecca Mardal and Mizlo.
      </p>
      <p>
        Viewers may notice I sometimes use American spelling and I sometimes use
        British/Australian spelling. That's because I'm Australian American. G'day. 🇦🇺 🇺🇸
      </p>
      {/* A sleeping cat closes out the page */}
      <div className="page-tail">
        {/* Cream outline for dark mode, original black outline for light mode */}
        <img
          className="tail-cat coffee-dark"
          src="/cat-cream.gif"
          alt="Pixel-art gray cat sleeping"
          width={443}
          height={275}
        />
        <img
          className="tail-cat coffee-light"
          src="/cat.gif"
          alt="Pixel-art gray cat sleeping"
          width={443}
          height={275}
        />
      </div>
      </>
    ),
  },
];

// Slideshow: shows one image at a time and moves to the next every 5 seconds.
// The arrows and dots switch images by hand. Each image links to its live
// site. It pauses while the mouse or keyboard focus is on it, so nobody has
// an image change under them mid-look.
function Carousel({
  slides,
  interval = 5000,
}: {
  slides: { src: string; alt: string; href: string }[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  // Restarts whenever the image changes, so a manual switch gets a full 5 seconds
  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      interval,
    );
    return () => clearTimeout(timer);
  }, [index, paused, interval, slides.length]);

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Voxxy screenshots"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel-frame">
        {slides.map((s, i) => (
          <a
            key={s.src}
            className={i === index ? "carousel-slide active" : "carousel-slide"}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} />
            <span className="carousel-visit">
              Visit {new URL(s.href).hostname.replace(/^www\./, "")} ↗
            </span>
          </a>
        ))}
      </div>
      <div className="carousel-dots">
        <button
          type="button"
          className="carousel-arrow prev"
          aria-label="Previous image"
          onClick={prev}
        >
          <span />
        </button>
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={i === index ? "carousel-dot active" : "carousel-dot"}
            aria-label={`Show image ${i + 1} of ${slides.length}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => setIndex(i)}
          >
            <span />
          </button>
        ))}
        <button
          type="button"
          className="carousel-arrow next"
          aria-label="Next image"
          onClick={next}
        >
          <span />
        </button>
      </div>
    </div>
  );
}

// Pixel-art coffee cup in the side column, between the icons and the Control Panel
function CoffeeCup() {
  return (
    <div className="side-coffee">
      {/* Cream-tinted original for dark mode, muted version for light mode */}
      <img
        className="static-art coffee-dark"
        src="/coffee-cream.gif"
        alt="Pixel-art cup of coffee"
        width={480}
        height={480}
      />
      <img
        className="static-art coffee-light"
        src="/coffee-muted.gif"
        alt="Pixel-art cup of coffee"
        width={480}
        height={480}
      />
    </div>
  );
}

function SocialLinks() {
  return (
    <ul className="social">
      <li>
        <a href="https://github.com/harrir11" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 16 16" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
          </svg>
        </a>
      </li>
      <li>
        <a
          href="https://www.linkedin.com/in/r-m-harris-846b711a7/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg viewBox="0 0 16 16" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
          </svg>
        </a>
      </li>
      <li>
        <a
          href="https://www.voxxypresents.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Voxxy"
          title="Voxxy"
        >
          {/* viewBox is cropped to the V itself, so it fills the full 26px height like the other icons */}
          <svg viewBox="0.5 1.5 15 13" width="30" height="26" fill="currentColor" aria-hidden="true">
            <path d="M0.5 2L6.4 1.8L9.6 9.3L6 14.5ZM7.6 1.7L15.5 1.5L10.2 7.7Z" />
          </svg>
        </a>
      </li>
      <li>
        <a
          href="https://voxxyart.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Voxxy"
          title="Voxxy"
        >
<svg viewBox="0 0 16 16" width="26" height="26" fill="currentColor" aria-hidden="true">
  {/* Thick outlined frame with square corner knobs (frame design by Elijah Browne),
      a solid panel inside, and the V cut out of the panel */}
  <defs>
    <mask id="artwall-frame" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16">
      <g stroke="#fff" strokeWidth="2" strokeLinejoin="round">
        <path fillRule="evenodd" d="M2.2 1.5H13.8V14.5H2.2ZM4.2 3.5V12.5H11.8V3.5Z" />
        <rect x="1.7" y="1" width="2.5" height="2.5" /><rect x="11.8" y="1" width="2.5" height="2.5" />
        <rect x="1.7" y="12.5" width="2.5" height="2.5" /><rect x="11.8" y="12.5" width="2.5" height="2.5" />
      </g>
      <g fill="#000">
        <path fillRule="evenodd" d="M2.2 1.5H13.8V14.5H2.2ZM4.2 3.5V12.5H11.8V3.5Z" />
        <rect x="1.7" y="1" width="2.5" height="2.5" /><rect x="11.8" y="1" width="2.5" height="2.5" />
        <rect x="1.7" y="12.5" width="2.5" height="2.5" /><rect x="11.8" y="12.5" width="2.5" height="2.5" />
      </g>
    </mask>
    <mask id="artwall-v" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16">
      <rect width="16" height="16" fill="#fff" />
      <path fill="#000" transform="translate(8 8) scale(0.8) translate(-8 -8)" d="M5 5.6L7.36 5.52L8.64 8.52L7.2 10.6ZM7.84 5.48L11 5.4L8.88 7.88Z" />
    </mask>
  </defs>
  <rect width="16" height="16" mask="url(#artwall-frame)" />
  <rect x="4.6" y="3.9" width="6.8" height="8.2" fill="currentColor" mask="url(#artwall-v)" />
</svg>
        </a>
      </li>
      <li>
        <a
          href="mailto:rebecca.mare.harris@gmail.com"
          aria-label="Email rebecca.mare.harris@gmail.com"
          title="rebecca.mare.harris@gmail.com"
        >
          <svg viewBox="0 0 16 16" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z" />
          </svg>
        </a>
      </li>
    </ul>
  );
}

function SectionBlock({
  section,
  level,
}: {
  section: Section;
  level: "h3" | "h4";
}) {
  const Heading = level;
  const [open, setOpen] = useState(false);
  const hasMore = Boolean(section.points && section.points.length > 0);
  return (
    <div className="section">
      <Heading>
        {section.href ? (
          <a href={section.href} target="_blank" rel="noreferrer">
            {section.title}
          </a>
        ) : (
          section.title
        )}
        {section.titleLinks?.map((l) => (
          <span key={l.href}>
            {" | "}
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.text}
            </a>
          </span>
        ))}
      </Heading>
      {section.meta && <p className="meta">{section.meta}</p>}
      {section.summary && <p>{section.summary}</p>}
      {hasMore && (
        <button
          type="button"
          className="toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          style={{
            background: "none",
            border: "none",
            color: "inherit",
            font: "inherit",
            padding: 0,
            margin: "0 0 12px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {open ? "See less" : "See more"}
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              transition: "transform 0.2s",
              transform: open ? "rotate(180deg)" : "none",
            }}
          >
            ▾
          </span>
        </button>
      )}
      {open && (
        <>
          {section.pointsHeading && (
            <p className="points-heading">{section.pointsHeading}</p>
          )}
          {section.points && (
            <ul className="points">
              {section.points.map((point) =>
                typeof point === "string" ? (
                  <li key={point}>{point}</li>
                ) : (
                  <li key={point.label}>
                    <strong>
                      {point.href ? (
                        <a href={point.href} target="_blank" rel="noreferrer">
                          {point.label}
                        </a>
                      ) : (
                        point.label
                      )}
                      :
                    </strong>{" "}
                    {point.text}
                  </li>
                )
              )}
            </ul>
          )}
        </>
      )}
      {section.stack.length > 0 && (
        <ul className="stack">
          {section.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const COLLAPSIBLE_GROUPS = ["Toolkit", "Experience", "Education"];

function GroupBlock({ group }: { group: Group }) {
  const collapsible = COLLAPSIBLE_GROUPS.includes(group.heading);
  // Toolkit (the skills list) starts open; the other groups start collapsed
  const [open, setOpen] = useState(group.heading === "Toolkit");
  const showSections = !collapsible || open;
  return (
    <div className="group">
      <h3>{group.heading}</h3>
      {collapsible && (
        <button
          type="button"
          className="toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          style={{
            background: "none",
            border: "none",
            color: "inherit",
            font: "inherit",
            padding: 0,
            margin: "12px 0 0",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {open ? "See less" : "See more"}
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              transition: "transform 0.2s",
              transform: open ? "rotate(180deg)" : "none",
            }}
          >
            ▾
          </span>
        </button>
      )}
      {showSections &&
        group.sections.map((section) => (
          <SectionBlock key={section.title} section={section} level="h4" />
        ))}
    </div>
  );
}

function ProjectContent({ project }: { project: Project }) {
  return (
    <div className={project.image ? "intro" : undefined}>
      {project.image && (
        <figure style={{ margin: 0, flexShrink: 0 }}>
          <img
            className="portrait"
            src={project.image.src}
            alt={project.image.alt}
          />
          <figcaption style={{ fontSize: "0.75rem", opacity: 0.7, marginTop: 4 }}>
            Made by hand with{" "}
            <a href="https://www.pixilart.com/" target="_blank" rel="noreferrer">
              pixilart.com
            </a>
          </figcaption>
        </figure>
      )}
      <div className="text">
        <h2>{project.label}</h2>
        {(Array.isArray(project.summary)
          ? project.summary
          : [project.summary]
        ).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
        {project.content}
        {project.links && (
          <ul className="links">
            {project.links.map((l) => (
              <li key={l.label}>
                {l.label}:{" "}
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  download={l.download || undefined}
                >
                  {l.text}
                </a>
              </li>
            ))}
          </ul>
        )}
        {project.stack.length > 0 && (
          <ul className="stack">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        )}
        {project.sections?.map((section) => (
          <SectionBlock key={section.title} section={section} level="h3" />
        ))}
        {project.groups?.map((group) => (
          <GroupBlock key={group.heading} group={group} />
        ))}
      </div>
    </div>
  );
}

const ROLES = [
  "Fullstack Engineer",
  "Product Engineer",
  "Code Monkey",
  "AI Ethicist",
  "Artist",
  "Writer",
  "Caffeinated Yapper",
];

// Types each role, pauses, backspaces it, then moves to the next
function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    if (prefersReducedMotion()) {
      // No typing for reduced motion: just swap whole words
      setText(word);
      const id = setTimeout(() => setIndex((index + 1) % words.length), 2500);
      return () => clearTimeout(id);
    }
    let delay: number;
    if (!deleting && text === word) {
      delay = 1600; // pause on the full word
    } else if (deleting && text === "") {
      delay = 300; // short pause before the next word
    } else {
      delay = deleting ? 45 : 95;
    }
    const id = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(
          deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
        );
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, words]);

  return (
    <p className="typer" aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="typer-caret" aria-hidden="true">
        _
      </span>
    </p>
  );
}

type Theme = "dark" | "light";

const systemTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

// Swap the whole page's colours in one go. Where the browser supports it, the old
// and new page crossfade as a single picture, so no part changes before another.
function switchTheme(update: () => void) {
  const root = document.documentElement;
  const run = () => {
    // Stop per-element colour transitions so nothing lags behind the rest
    root.classList.add("theme-switching");
    flushSync(update);
    void root.offsetHeight;
    requestAnimationFrame(() => root.classList.remove("theme-switching"));
  };
  if (!document.startViewTransition || prefersReducedMotion()) {
    run();
    return;
  }
  document.startViewTransition(run);
}

// Pixel-style on/off switch used by the left-side controls
function Switch({
  on,
  onToggle,
  label,
  ariaLabel,
}: {
  on: boolean;
  onToggle: () => void;
  label: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={ariaLabel}
      className="switch"
      onClick={onToggle}
    >
      <span className="switch-track" aria-hidden="true">
        <span className="switch-knob" />
      </span>
      {label}
    </button>
  );
}

const MUSIC_SRC = "/pretty-please-lofi.mp3";

function Controls({
  mobile,
  open,
  onClose,
}: {
  mobile: boolean;
  open: boolean;
  onClose: () => void;
}) {
  // Theme follows the device setting until the visitor flips the switch
  const [theme, setTheme] = useState<Theme>(() => {
    const initial = systemTheme();
    document.documentElement.dataset.theme = initial;
    return initial;
  });
  const [manual, setManual] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [textScale, setTextScale] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isPopup = mobile && open;

  // Phones: Escape closes the pop-up, focus starts on its close button,
  // and the page behind it doesn't scroll
  useEffect(() => {
    if (!isPopup) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [isPopup, onClose]);

  useEffect(() => {
    if (manual) return;
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onChange = () =>
      switchTheme(() => setTheme(mq.matches ? "light" : "dark"));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [manual]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    document.documentElement.style.setProperty("--text-scale", String(textScale));
  }, [textScale]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = volume;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <div
      className={isPopup ? "control-dialog open" : "control-dialog"}
      onClick={(e) => {
        // Tapping the dimmed area outside the panel closes it
        if (isPopup && e.target === e.currentTarget) onClose();
      }}
    >
    <div
      id="control-panel"
      className="controls"
      role={isPopup ? "dialog" : "group"}
      aria-modal={isPopup || undefined}
      aria-labelledby="control-panel-title"
    >
      <h2 id="control-panel-title" className="controls-title">
        Control Panel
      </h2>
      {mobile && (
        <button
          ref={closeRef}
          type="button"
          className="panel-close"
          aria-label="Close Control Panel"
          onClick={onClose}
        >
          ×
        </button>
      )}
      <Switch
        on={theme === "dark"}
        onToggle={() => {
          setManual(true);
          switchTheme(() => setTheme(theme === "dark" ? "light" : "dark"));
        }}
        label="Light/Dark Mode"
        ariaLabel="Dark mode"
      />
      <Switch
        on={playing}
        onToggle={toggleMusic}
        label="Lofi Music"
      />
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="none" />
      <label className="slider">
        <span>Volume</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </label>
      <label className="slider">
        <span>Text Size</span>
        <input
          type="range"
          min={0.85}
          max={1.4}
          step={0.05}
          value={textScale}
          onChange={(e) => setTextScale(Number(e.target.value))}
        />
      </label>
    </div>
    </div>
  );
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [active, setActive] = useState<string>(projects[0].id);
  const [indicator, setIndicator] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const [animate, setAnimate] = useState(false);
  const [mobile, setMobile] = useState(
    () => window.matchMedia("(max-width: 800px)").matches
  );
  const [panelOpen, setPanelOpen] = useState(false);
  const panelButtonRef = useRef<HTMLButtonElement>(null);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 800px)");
    const onChange = () => {
      setMobile(mq.matches);
      if (!mq.matches) setPanelOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Phones: the tabs stick right under the name header, whatever its height
  useLayoutEffect(() => {
    const aside = asideRef.current;
    if (!aside) return;
    const set = () =>
      document.documentElement.style.setProperty(
        "--header-h",
        `${aside.getBoundingClientRect().height}px`
      );
    set();
    const ro = new ResizeObserver(set);
    ro.observe(aside);
    return () => ro.disconnect();
  }, []);

  const closePanel = useCallback(() => {
    setPanelOpen(false);
    panelButtonRef.current?.focus();
  }, []);
  const navRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  // While a clicked scroll is in progress, don't let scroll-spy override the clicked tab
  const lockUntil = useRef(0);

  // Scroll-spy: highlight the section currently under the sticky menu
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < lockUntil.current) return;
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 48;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = projects[0].id;
      if (atBottom) {
        current = projects[projects.length - 1].id;
      } else {
        for (const p of projects) {
          const el = document.getElementById(p.id);
          if (el && el.getBoundingClientRect().top <= line) current = p.id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onScrollEnd = () => {
      lockUntil.current = 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Measure the active tab so the outlined rectangle can glide to it
  useLayoutEffect(() => {
    const measure = () => {
      const tab = tabRefs.current[active];
      if (tab) {
        setIndicator({
          x: tab.offsetLeft,
          y: tab.offsetTop,
          w: tab.offsetWidth,
          h: tab.offsetHeight,
        });
      }
    };
    measure();
    const nav = navRef.current;
    const ro = new ResizeObserver(measure);
    if (nav) ro.observe(nav);
    // Tabs widen on hover, so re-measure when any tab changes size
    Object.values(tabRefs.current).forEach((t) => t && ro.observe(t));
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [active]);

  // Turn on the glide only after the first measurement (no slide-in on page load)
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const goTo = (id: string, smooth = true) => {
    const el = document.getElementById(id);
    if (!el) return;
    const nav = navRef.current;
    // Offset by the sticky tabs, plus the pinned static section on phones
    const navStickyTop = nav ? parseFloat(getComputedStyle(nav).top) || 0 : 0;
    const navHeight = (nav?.offsetHeight ?? 0) + navStickyTop;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
    lockUntil.current = Date.now() + 1200;
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    window.scrollTo({
      top,
      behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto",
    });
  };

  // Support links like /#voxxy
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (projects.some((p) => p.id === id)) goTo(id, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="page">
      <aside className="static-column" ref={asideRef}>
        <div className="static-frame">
          <div className="name-row">
            <h1>R.M. Harris</h1>
            {mobile && (
              <button
                ref={panelButtonRef}
                type="button"
                className="panel-button"
                aria-label="Control Panel"
                title="Control Panel"
                aria-haspopup="dialog"
                aria-expanded={panelOpen}
                aria-controls="control-panel"
                onClick={() => setPanelOpen(true)}
              >
                <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z" />
                </svg>
              </button>
            )}
          </div>
          <Typewriter words={ROLES} />
          <CoffeeCup />
          <div className="static-social">
            <SocialLinks />
          </div>
          <Controls mobile={mobile} open={panelOpen} onClose={closePanel} />
        </div>
      </aside>

      <div className="scroll-column">
        <nav className="tabs" ref={navRef} aria-label="Sections">
          <span
            className={animate ? "tab-indicator animate" : "tab-indicator"}
            aria-hidden="true"
            style={{
              transform: `translate(${indicator.x}px, ${indicator.y}px)`,
              width: indicator.w,
              height: indicator.h,
            }}
          />
          {projects.map((p) => (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[p.id] = el;
              }}
              id={`tab-${p.id}`}
              aria-current={p.id === active ? "true" : undefined}
              className={p.id === active ? "tab active" : "tab"}
              onClick={() => goTo(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>

        {projects.map((project) => (
          <section key={project.id} id={project.id} className="panel">
            <ProjectContent project={project} />
          </section>
        ))}
      </div>
    </main>
  );
}
