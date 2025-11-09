import { Suspense, lazy, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react'
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from 'recharts'
import clsx from 'clsx'
const BackgroundNetwork = lazy(async () => ({
  default: (await import('./components/BackgroundNetwork')).BackgroundNetwork,
}))

type TimelineItem = {
  company: string
  period: string
  highlights: string[]
  metrics: string[]
}

type Project = {
  title: string
  summary: string
  impact: string[]
  stack: string[]
  architecture: string
  link?: string
}

const techHighlights = [
  {
    title: 'Cloud-Native Node.js',
    blurb: 'Architect and ship Azure AKS-hosted Node.js microservices using Express.js, REST, and GraphQL.',
  },
  {
    title: 'Data & Performance',
    blurb: 'Optimize Parquet exports with streams, chunking, and memory pooling for 5× throughput gains.',
  },
  {
    title: 'Microservices Architecture',
    blurb: 'Model domains with OOP patterns, async/await workflows, and reusable REST & GraphQL interfaces.',
  },
  {
    title: 'CI/CD Automation',
    blurb: 'Automate Docker-based pipelines in Azure DevOps, Jenkins, and GitLab for rapid, secure releases.',
  },
  {
    title: 'Testing & Quality',
    blurb: 'Enforce unit and WebDriverIO automation suites with Allure analytics to curb failures by 50%.',
  },
  {
    title: 'React & Frontend Enablement',
    blurb: 'Ship React dashboards, SAP Fiori/UI5, and Ext JS interfaces with localisation-ready experiences.',
  },
]

const timeline: TimelineItem[] = [
  {
    company: 'TJC Group',
    period: '2023 – Present',
    highlights: [
      'Designed and deployed Azure AKS-hosted Node.js microservices for SAP workloads using Express.js, REST, and GraphQL.',
      'Implemented Parquet export streams with chunking and memory pooling to deliver 40% RAM savings & 5× throughput.',
      'Built NLP-to-SQL microservice leveraging Azure OpenAI, LangChain, and LangGraph to trim query latency by 30%.',
      'Integrated Mend Bolt scans and dependency audits across Azure DevOps pipelines to harden security posture.',
      'Delivered React admin dashboards and Grafana-ready telemetry views for microservice observability.',
      'Scaled automated testing with WebDriverIO + Allure, cutting failures by 50% and report storage by 60%.',
    ],
    metrics: ['25 → 5 min deployments', '40% RAM savings', '4× release frequency'],
  },
  {
    company: 'Enovate IT',
    period: '2022 – 2023',
    highlights: [
      'Delivered high-performance Node.js + Express APIs backed by MySQL and PostgreSQL.',
      'Applied microservices patterns and reusable modules to strengthen maintainability.',
      'Built React monitoring dashboards and reusable widgets to visualise trading workloads.',
      'Automated unit tests and Jenkins pipelines to boost API reliability and reduce integration issues by 35%.',
    ],
    metrics: ['20% faster responses', '35% fewer integration issues'],
  },
  {
    company: 'Infosys',
    period: '2020 – 2022',
    highlights: [
      'Built and maintained scalable RESTful services and UI components using JavaScript (ES6) and React.',
      'Elevated service reliability to 99% uptime through proactive monitoring, refactors, and resilient async patterns.',
    ],
    metrics: ['99% uptime', 'Global delivery enablement'],
  },
]

const projects: Project[] = [
  {
    title: 'Trading Automation Platform',
    summary:
      'Full-stack Node.js + GraphQL + React platform automating Zerodha and Upstox trading workflows in real time.',
    impact: [
      'Automated 90% of manual trades with event-driven execution and alerting.',
      'Delivered React command center with live positions and resilient notification flows.',
    ],
    stack: ['React', 'Node.js', 'GraphQL', 'Zerodha API', 'Redis', 'PostgreSQL'],
    architecture:
      'GraphQL gateway orchestrating broker APIs with Redis-backed workers and a React operations console with real-time telemetry.',
    link: 'https://github.com/mccmrunal',
  },
  {
    title: 'NLP-to-SQL Generator',
    summary:
      'TypeScript microservice translating natural language to complex SQL using Azure OpenAI, LangChain, and LangGraph with a React oversight UI.',
    impact: [
      'Delivered 70% reduction in manual query effort via curated prompt orchestration.',
      'React dashboards surface generated SQL with schema insights for faster analyst validation.',
    ],
    stack: ['React', 'TypeScript', 'Azure OpenAI', 'LangChain', 'Azure Functions'],
    architecture:
      'Serverless Azure Functions coordinating prompt pipelines with schema metadata and a React review surface backed by deterministic fallbacks.',
  },
  {
    title: 'Multi-Source News Aggregator',
    summary:
      'Scalable data pipeline pulling 50+ sources with asynchronous scraping, NLP enrichment, and React-based editorial tooling.',
    impact: [
      'Achieved 95% content accuracy with efficient caching and enrichment.',
      'Empowered editors with React dashboards for curation and confidence scoring.',
    ],
    stack: ['React', 'Python', 'FastAPI', 'Celery', 'Elasticsearch'],
    architecture:
      'Celery workers orchestrate fetch, enrichment, and indexing into Elasticsearch while a React front-end drives moderation workflows.',
  },
]

const radarData = [
  { category: 'JavaScript', Mrunal: 95 },
  { category: 'TypeScript', Mrunal: 92 },
  { category: 'React', Mrunal: 90 },
  { category: 'Python', Mrunal: 78 },
  { category: 'SQL', Mrunal: 85 },
  { category: 'Node.js', Mrunal: 97 },
  { category: 'GraphQL', Mrunal: 88 },
  { category: 'Azure', Mrunal: 94 },
  { category: 'Docker', Mrunal: 90 },
  { category: 'CI/CD', Mrunal: 93 },
]

const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/mccmrunal',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/mccmrunal',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:mccmrunal@gmail.com',
    icon: Mail,
  },
]

const glowVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 1.2 } },
}

const sectionHeading = {
  initial: { y: 20, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.4 },
}

const hrEmail = 'mccmrunal@gmail.com'
const hrPhone = '+91-7972006469'

const SectionBadge = ({ label }: { label: string }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-neon-cyan">
    <Sparkles className="h-3.5 w-3.5" />
    {label}
  </span>
)

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-3xl rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-left shadow-glow"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-slate-300 hover:text-white"
        >
          Close
        </button>
        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
        <p className="mt-2 text-sm text-slate-300">{project.summary}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h4 className="text-sm font-semibold text-neon-cyan">Impact</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              {project.impact.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-neon-purple">▹</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h4 className="text-sm font-semibold text-neon-cyan">Architecture Notes</h4>
            <p className="mt-3 text-sm text-slate-200">{project.architecture}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-neon-purple/30 bg-neon-purple/10 px-3 py-1 text-xs text-neon-green"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-neon-cyan hover:text-white"
          >
            Explore repository
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </motion.div>
    </div>
  )
}

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const timelineWithIndex = useMemo(
    () =>
      timeline.map((entry, index) => ({
        ...entry,
        index,
        align: index % 2 === 0 ? 'left' : 'right',
      })),
    [],
  )

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <Suspense fallback={null}>
        <BackgroundNetwork />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,201,223,0.15),_transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(166,92,255,0.15),_transparent_45%)]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <div className="flex flex-col">
          <span className="text-sm font-mono uppercase tracking-[0.35em] text-slate-400">
            Mrunal Diwakar Chaudhari
          </span>
          <span className="text-xs font-mono text-slate-400">Senior Backend Engineer · Node.js · Cloud · Microservices</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a className="hover:text-white" href="#projects">
            Projects
          </a>
          <a className="hover:text-white" href="#experience">
            Experience
          </a>
          <a className="hover:text-white" href="#contact">
            Contact
          </a>
          <a className="hover:text-white" href="https://linkedin.com/in/mccmrunal" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24">
        <section id="hero" className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-10 shadow-glow md:p-16">
          <motion.div
            variants={glowVariants}
            initial="initial"
            animate="animate"
            className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-neon-cyan/40 via-neon-purple/30 to-transparent blur-3xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <SectionBadge label="Backend Systems Architect" />
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                  Hi, I&apos;m Mrunal — I design scalable, cloud-native Node.js microservices and APIs.
                </h1>
                <TypeAnimation
                  sequence={[
                    'React + Node Architect',
                    1800,
                    'Microservices Architecture Specialist',
                    1800,
                    'CI/CD & DevSecOps Automator',
                    1800,
                  ]}
                  repeat={Infinity}
                  className="text-lg font-mono text-neon-cyan"
                />
                <p className="max-w-xl text-base text-slate-300">
                  Results-driven backend engineer with 5+ years crafting Node.js microservices, React interfaces, event-driven
                  APIs, and production-grade CI/CD pipelines across Azure, AKS, AWS Lambda, and Docker.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-3 rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-6 py-3 text-sm font-semibold text-neon-cyan transition hover:border-neon-cyan/70 hover:text-white"
                >
                  <ArrowDownRight className="h-4 w-4" /> View Projects
                </a>
                <a
                  href="/Mrunal_Diwakar_Chaudhari_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Download className="h-4 w-4" /> Download Resume
                </a>
                <a
                  href="https://github.com/mccmrunal"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/60 px-6 py-3 text-sm font-semibold text-white/70 transition hover:text-white"
                >
                  <Github className="h-4 w-4" /> GitHub →
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-slate-400">
                <span>{hrEmail}</span>
                <span>{hrPhone}</span>
              </div>
            </div>
            <motion.div
              className="relative flex h-[320px] items-center justify-center rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-slate-900/70 to-slate-950 p-1"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.8 }}
            >
              <div className="absolute inset-0 rounded-[32px] bg-grid-slate bg-[size:24px_24px] opacity-20" />
              <motion.div
                className="relative h-full w-full rounded-[28px] bg-slate-950/90 p-6"
                animate={{
                  boxShadow: ['0 0 0 rgba(0,0,0,0)', '0 0 60px rgba(37, 201, 223, 0.25)', '0 0 0 rgba(0,0,0,0)'],
                }}
                transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">Delivery Pillars</p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-slate-100">
                  <div className="rounded-2xl border border-neon-cyan/40 bg-neon-cyan/5 p-4">
                    <p className="font-semibold text-neon-cyan">Microservices &amp; React</p>
                    <p className="mt-2 text-xs text-slate-300">Node.js services · React admin surfaces</p>
                  </div>
                  <div className="rounded-2xl border border-neon-purple/40 bg-neon-purple/10 p-4">
                    <p className="font-semibold text-neon-purple">Data &amp; Performance</p>
                    <p className="mt-2 text-xs text-slate-300">Parquet streams · Async optimization</p>
                  </div>
                  <div className="rounded-2xl border border-neon-green/40 bg-neon-green/10 p-4">
                    <p className="font-semibold text-neon-green">CI/CD &amp; DevSecOps</p>
                    <p className="mt-2 text-xs text-slate-300">Azure DevOps · Jenkins · GitLab</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-semibold text-white">Quality &amp; Testing</p>
                    <p className="mt-2 text-xs text-slate-300">Unit suites · WebDriverIO · Allure</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="relative rounded-3xl border border-white/10 bg-slate-900/40 p-10">
          <motion.div {...sectionHeading}>
            <SectionBadge label="About" />
            <div className="mt-6 space-y-4">
              <h2 className="text-3xl font-semibold text-white">Building backend systems that stay resilient in production.</h2>
              <p className="max-w-3xl text-base text-slate-300">
                Results-driven Backend Engineer with 5+ years designing scalable Node.js microservices, React interfaces, and
                APIs. Skilled in JavaScript (ES6+), TypeScript, React, Express.js, GraphQL, and REST with deep exposure to
                async/await, promises, streams, and optimisation techniques. Proven expertise across Azure, AKS, AWS Lambda,
                Docker, and modern CI/CD tooling such as Azure DevOps, Jenkins, GitLab, and GitHub Actions.
              </p>
            </div>
          </motion.div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {techHighlights.map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60 p-6"
              >
                <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-gradient-to-br from-neon-purple/40 to-neon-cyan/30 opacity-0 transition group-hover:opacity-80" />
                <p className="relative text-sm font-semibold text-neon-cyan">{card.title}</p>
                <p className="relative mt-3 text-sm text-slate-300">{card.blurb}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="experience" className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 p-10">
          <motion.div {...sectionHeading}>
            <SectionBadge label="Experience" />
            <h2 className="mt-6 text-3xl font-semibold text-white">An animated pipeline of impact.</h2>
          </motion.div>
          <div className="relative mt-12">
            <div className="absolute left-1/2 hidden h-full -translate-x-1/2 border-l border-dashed border-neon-cyan/40 md:block" />
            <div className="space-y-12">
              {timelineWithIndex.map((item) => (
                <motion.div
                  key={item.company}
                  className={clsx('grid gap-6 md:grid-cols-2', {
                    'md:text-right md:[&>*:first-child]:order-last': item.align === 'right',
                  })}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: item.index * 0.1 }}
                >
                  <div className="space-y-3">
                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-slate-400">{item.period}</p>
                    <h3 className="text-2xl font-semibold text-white">{item.company}</h3>
                    <ul className="space-y-3 text-sm text-slate-300">
                      {item.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-3 md:justify-end">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-neon-purple" />
                          <span className="max-w-md text-left md:text-right">{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div
                      className="absolute left-1/2 top-0 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-gradient-to-br from-neon-cyan via-neon-purple to-neon-green shadow-glow md:block"
                    />
                    <p className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">Pipeline Metrics</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm">
                      {item.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-full border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-1 text-neon-cyan"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="relative rounded-3xl border border-white/10 bg-slate-900/40 p-10">
          <motion.div {...sectionHeading}>
            <SectionBadge label="Projects" />
            <h2 className="mt-6 text-3xl font-semibold text-white">Microservice canvases with measurable outcomes.</h2>
          </motion.div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <motion.button
                key={project.title}
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -8 }}
                className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-slate-950/60 p-6 text-left"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent via-neon-purple/5 to-neon-cyan/10 opacity-0 transition group-hover:opacity-100" />
                <div className="relative">
                  <p className="text-xs font-mono uppercase tracking-[0.3em] text-slate-400">Architecture Story</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm text-slate-300">{project.summary}</p>
                </div>
                <div className="relative mt-auto flex items-center justify-between pt-6 text-sm text-neon-cyan">
                  <span>View build notes</span>
                  <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="visualizer" className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 p-10">
          <motion.div {...sectionHeading}>
            <SectionBadge label="Technical Skills" />
            <h2 className="mt-6 text-3xl font-semibold text-white">A balanced stack across languages, frameworks, and cloud.</h2>
          </motion.div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative rounded-3xl border border-white/10 bg-slate-950/60 p-6">
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-neon-cyan/20 via-transparent to-neon-purple/20 opacity-60" />
              <div className="relative h-80 w-full">
                <ResponsiveContainer>
                  <RadarChart data={radarData} outerRadius="80%">
                    <PolarGrid stroke="rgba(148, 163, 184, 0.3)" />
                    <PolarAngleAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis tick={{ fill: '#475569', fontSize: 10 }} angle={45} domain={[0, 100]} />
                    <Radar name="Mrunal" dataKey="Mrunal" stroke="#25c9df" fill="#25c9df" fillOpacity={0.35} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold text-neon-cyan">Languages &amp; Databases</h3>
                <p className="mt-3 text-sm text-slate-300">
                  JavaScript (ES6) · TypeScript · Python · SQL · PostgreSQL · MySQL · SQL Server · SAP HANA · Redis
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold text-neon-cyan">Frameworks &amp; Cloud</h3>
                <p className="mt-3 text-sm text-slate-300">
                  React · Node.js · Express.js · GraphQL · REST APIs · Azure · AKS · AWS Lambda · Docker · Kubernetes · Azure DevOps · Jenkins · GitLab CI/CD · GitHub Actions
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-base font-semibold text-neon-cyan">Concepts &amp; Testing</h3>
                <p className="mt-3 text-sm text-slate-300">
                  Microservices Architecture · Design Patterns · Event Loop · Streams · Promises · Async/Await · Unit Testing · WebDriverIO · Selenium · Chai · Allure
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-10">
          <motion.div {...sectionHeading}>
            <SectionBadge label="Contact" />
            <h2 className="mt-6 text-3xl font-semibold text-white">Let&apos;s build something scalable.</h2>
          </motion.div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm text-slate-300">
                I collaborate with product and platform teams to ship resilient services. Drop a note about your next
                challenge or role—let&apos;s architect outcomes that matter.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-neon-cyan" />
                  <a href={`mailto:${hrEmail}`} className="hover:text-white">
                    {hrEmail}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-neon-cyan" />
                  <a href={`tel:${hrPhone}`} className="hover:text-white">
                    {hrPhone}
                  </a>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-4">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/70 transition hover:text-white"
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            <form className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/60 p-6">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder:text-slate-500 focus:border-neon-purple/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Email</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder:text-slate-500 focus:border-neon-purple/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Project Brief</label>
                <textarea
                  rows={4}
                  placeholder="Tell me about the initiative..."
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder:text-slate-500 focus:border-neon-purple/60 focus:outline-none"
                />
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-neon-purple/40 bg-neon-purple/10 px-6 py-3 text-sm font-semibold text-neon-purple transition hover:border-neon-purple/70 hover:text-white"
              >
                Submit Request
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 bg-slate-950/80 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-6 text-center text-xs font-mono text-slate-500">
          <p>
            © {new Date().getFullYear()} Mrunal Diwakar Chaudhari · Senior Backend Engineer. Crafted with React, Tailwind, and
            Framer Motion.
          </p>
          <p>Optimized for Vercel deployments and production-grade build pipelines.</p>
        </div>
      </footer>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  )
}

export default App
