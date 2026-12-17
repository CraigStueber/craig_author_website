import type { Metadata } from "next";
import Link from "next/link";
import styles from "./research.module.css";

export const metadata: Metadata = {
  title: "Research | Craig Stueber",
  description:
    "Explore Craig Stueber's research into artificial intelligence, machine understanding, behavioral reliability, and AI-generated software security.",
};

const researchProjects = [
  {
    title: "Understanding the World in Words",
    category: "Independent Research",
    status: "Research Design",
    description:
      "An investigation into whether artificial intelligence can develop meaningful representations of the world through language alone, without direct sensory experience.",
    topics: [
      "World Models",
      "Machine Understanding",
      "Language",
      "Learning Modalities",
    ],
    href: "/research/understanding-the-world-in-words",
  },
  {
    title: "Evaluating the Security of AI-Generated Code",
    category: "Doctoral Dissertation",
    status: "In Progress",
    description:
      "A quantitative investigation comparing the security of AI-generated and human-written software, examining vulnerability patterns and severity through established security frameworks.",
    topics: [
      "AI Security",
      "Software Engineering",
      "OWASP",
      "CVSS",
    ],
    href: "/research/ai-generated-code-security",
  },
];

export default function ResearchPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <h1>Research</h1>

        <p className={styles.introduction}>
          My research explores how artificial intelligence learns,
          represents, and interacts with the world, with a particular
          focus on machine understanding, security, and behavioral
          reliability.
        </p>

        <p className={styles.introduction}>
          This space documents my ongoing investigations, research
          methodologies, experimental findings, and the questions
          that drive them.
        </p>
      </header>

      <section
        className={styles.projects}
        aria-labelledby="research-projects"
      >
        <h2 id="research-projects">Research Projects</h2>

        {researchProjects.map((project) => (
          <article
            key={project.href}
            className={styles.projectCard}
          >
            <div className={styles.projectHeader}>
              <span className={styles.category}>
                {project.category}
              </span>

              <span className={styles.status}>
                {project.status}
              </span>
            </div>

            <h3>
              <Link href={project.href}>
                {project.title}
              </Link>
            </h3>

            <p className={styles.description}>
              {project.description}
            </p>

            <ul className={styles.topics}>
              {project.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>

            <Link
              href={project.href}
              className={styles.projectLink}
            >
              Explore Research →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}