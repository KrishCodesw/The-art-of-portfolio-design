"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { SiGithub } from "react-icons/si";
import { useTheme } from "./ThemeProvider";

type Theme = "light" | "dark";

type Project = {
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  tags: string[];
  links: {
    live?: string;
    repo?: string;
  };
};

// --- Data Objects ---
const projects: Project[] = [
  {
    title: "RecoveryGuard",
    description:
      "A read-only research prototype for Apache Kafka that separates “the cluster is back” from “the data is intact” — turning metadata snapshots into evidence-backed, deterministic verdicts.",
    image: "/recoveryguard-poster-detected@2x.png",
    tags: ["Java", "Apache Kafka", "SQLite"],
    links: {
      repo: "https://github.com/KrishCodesw/recoveryguard",
    },
  },
  {
    title: "Agent Hub",
    description:
      "A self-hosted operations layer for coding agents: one dashboard to run tasks, talk by voice, replay events, and approve risky tool calls across Claude Code, OpenCode and any MCP-speaking agent.",
    image: "/agenthub.png",
    tags: ["TypeScript", "MCP", "LiveKit"],
    links: {
      repo: "https://github.com/KrishCodesw/agent-f",
    },
  },
  {
    title: "IMD-MWO Duty Roster",
    description:
      "A proposal-first duty roster for MWO Mumbai that replaces manual Excel sheets — leave, attendance, cover/swap ledgers and audit-ready exports. A three-person build; I own the API and data layer.",
    image: "/imd.png",
    tags: ["Next.js", "Fastify", "PostgreSQL"],
    links: {
      repo: "https://github.com/KrishCodesw/imd-mwo",
    },
  },
  {
    title: "Campus Lost & Found",
    description:
      "A campus lost-and-found platform where students report items and submit proof-backed claims, while admins verify ownership, manage desk inventory and export records. Built on React and Spring Boot with JWT + Google OAuth.",
    image: "/lostandfound.png",
    tags: ["React", "Spring Boot", "MySQL"],
    links: {
      repo: "https://github.com/KrishCodesw/LostNFound_System",
    },
  },
  {
    title: "TCET's Research Culture Development Cell",
    description:
      "Managing 2,000+ student projects & publications annually, from assignment to public showcase - without the operational overhead. One platform that brings structure, visibility, and accountability to the entire academic project lifecycle.",
    image: "/tcetcoe.png",
    tags: ["Research Ops", "Analytics"],
    links: {
      live: "https://showcase.tcetcercd.in/analytics",
    },
  },
  {
    title: "JanSamvaad",
    description:
      "Report, track, and resolve your city's problems. The app uniting citizens for action.",
    image: "/jansamvaad.png",
    tags: ["Civic Tech", "TypeScript"],
    links: {
      live: "https://jansamwaad.vercel.app/",
      repo: "https://github.com/KrishCodesw/JanSamwaad",
    },
  },
  {
    title: "getSQL",
    description:
      "The schema-aware SQL agent: generate queries, visualise relationships and export production-ready ER diagrams. Currently inactive while its demo keys are renewed.",
    image: "/getsql.png",
    // Keep the headline in frame; the source screenshot is wider than 16:9.
    imagePosition: "20% top",
    tags: ["AI Agent", "SQL"],
    links: {
      live: "https://getsql.vercel.app/",
    },
  },
  {
    title: "Solana Nexus",
    description:
      "A high-performance dashboard for the Solana Token-2022 era, replacing fragmented CLI tooling with a caching-optimised workspace to track, mint and distribute digital assets.",
    image: "/solananexus.png",
    tags: ["Solana", "Token-2022"],
    links: {
      live: "https://solananexus.vercel.app/",
    },
  },
];

const otherProjects = [
  "A full end-to-end terraform configuration project which provisions 3 AWS infrastructure resources, AWS EC2, RDS and a S3 bucket all in a modular code structure implementing practices of infrastructure as code.",
  "Containerizing different applications via Docker and deploying them in various methods like EC2, ASGs, ECS, ECR.",
  "Deploying a monorepo to a VM via Docker and CI/CD.",
  "Auto Email Terminal based AI Agent.",
  "Deploying a containerized Node.js application to ECR via CI/CD pipeline.",
  "Monitoring the above via tools like NewRelic, Prometheus and Grafana.",
  "Reminder app with Twilio.",
  "Paytm, with a twist.",
];

// --- Sub-components ---
const IMAGE_SIZES =
  "(min-width: 1024px) 436px, (min-width: 640px) calc(50vw - 3rem), calc(100vw - 2rem)";

type ProjectCardProps = {
  project: Project;
  theme: Theme;
  index: number;
};

const ProjectCard = ({ project, theme, index }: ProjectCardProps) => {
  const primaryHref = project.links.live ?? project.links.repo;
  if (!primaryHref) return null;

  const isDark = theme === "dark";
  const focusOutline = isDark
    ? "focus-visible:outline-gray-300"
    : "focus-visible:outline-gray-700";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: (index % 2) * 0.06,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="group flex h-full w-full flex-col"
    >
      {/* Preview image (click target, hidden from keyboard and screen readers) */}
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-zinc-900 ring-1 ${
          isDark ? "ring-white/10" : "ring-black/[0.06]"
        }`}
      >
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="relative block h-full w-full"
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes={IMAGE_SIZES}
            loading="lazy"
            decoding="async"
            style={
              project.imagePosition
                ? { objectPosition: project.imagePosition }
                : undefined
            }
            className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover:scale-[1.03]"
          />
        </a>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-start justify-between gap-3 rounded-md text-base font-medium leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[17px] ${focusOutline} ${
            isDark
              ? "text-gray-100 hover:text-white"
              : "text-gray-900 hover:text-black"
          }`}
        >
          <span>{project.title}</span>
          <span
            aria-hidden="true"
            className={`mt-0.5 shrink-0 opacity-60 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover:-translate-y-0.5 ${
              isDark ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>

        <p
          className={`mt-2.5 text-sm leading-relaxed ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {project.description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`Tags for ${project.title}`}
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] leading-relaxed ${
                isDark
                  ? "border-white/[0.08] bg-white/[0.05] text-gray-300"
                  : "border-black/[0.07] bg-black/[0.035] text-gray-600"
              }`}
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <div
            className={`flex items-center gap-5 border-t pt-3.5 text-xs font-medium ${
              isDark ? "border-white/[0.08]" : "border-black/[0.08]"
            }`}
          >
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
                className={`inline-flex items-center gap-1.5 rounded-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${focusOutline} ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site (opens in a new tab)`}
                className={`inline-flex items-center gap-1 rounded-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${focusOutline} ${
                  isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const CraftsKJ = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="disable-selection"
        className={`min-h-screen py-10 px-4 transition-colors duration-300 sm:px-6 md:px-8 ${
          isDark ? "bg-black" : "bg-white"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1
              className={`font-sans text-2xl tracking-tight sm:text-3xl ${
                isDark ? "text-gray-100" : "text-gray-900"
              }`}
            >
              Recent Builds
            </h1>
            <p
              className={`mt-2 text-base ${
                isDark ? "text-gray-400" : "text-gray-600"
              }`}
            >
              A selection of my recent work and technical experiments.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                theme={theme}
                index={index}
              />
            ))}
          </div>

          {/* Other Projects / Ledger Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className={`mt-16 border-t pt-12 ${
              isDark ? "border-white/10" : "border-black/10"
            }`}
          >
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2
                className={`text-2xl tracking-tight sm:text-3xl ${
                  isDark ? "text-gray-200" : "text-gray-900"
                }`}
              >
                Experiments & Infrastructure
              </h2>
              <a
                href="https://github.com/KrishCodesw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Krish's GitHub profile (opens in a new tab)"
                className={`shrink-0 rounded-full p-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isDark
                    ? "text-gray-400 hover:bg-white/5 hover:text-white focus-visible:outline-gray-300"
                    : "text-gray-600 hover:bg-black/5 hover:text-black focus-visible:outline-gray-700"
                }`}
              >
                <SiGithub className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            <ul className="flex flex-col">
              {otherProjects.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`group flex items-start border-b border-dashed py-4 transition-colors sm:py-5 ${
                    isDark
                      ? "border-white/10 text-gray-400 hover:text-gray-200"
                      : "border-black/10 text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span
                    className={`mr-4 mt-[2px] font-mono text-xs opacity-40 transition-opacity group-hover:opacity-100 sm:mr-6 ${
                      isDark ? "text-white" : "text-black"
                    }`}
                  >
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed sm:text-base">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default CraftsKJ;
