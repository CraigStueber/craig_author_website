import type { Metadata } from "next";
import Link from "next/link";
import styles from "../project.module.css";

export const metadata: Metadata = {
  title: "Evaluating the Security of AI-Generated Code | Craig Stueber",
  description:
    "A doctoral research investigation into the security of AI-generated code through a custom vulnerability scoring framework integrating OWASP, CVSS, and AI-specific vulnerability patterns.",
};

// Update these as the research progresses.

const researchStatus = "Data Collection";

const currentPhase = 3;

const researchUpdate =
  "The study has advanced to the data collection phase. Current work focuses on generating AI-produced code artifacts using standardized programming prompts and collecting functionally matched human-written artifacts from historical open-source repositories. These artifacts will form the dataset for the subsequent vulnerability assessment and statistical analysis.";

const researchPhases = [
  "Dissertation proposal development and refinement",
  "Committee approval and applicable ethics requirements",
  "Scoring framework finalization and review",
  "Code artifact collection and generation",
  "Vulnerability assessment",
  "Statistical analysis and interpretation",
  "Dissertation completion and defense",
];

interface RelatedArticle {
  title: string;
  description: string;
  href: string;
}

const relatedArticles: RelatedArticle[] = [];

const researchQuestions = [
  {
    title: "AI-Generated vs. Human-Written Code",
    description:
      "How does the security of AI-generated code compare to human-written code when evaluated using a standardized vulnerability scoring framework?",
  },
  {
    title: "Programming Task Types",
    description:
      "Do vulnerability counts detected by the proposed security scoring framework differ significantly across web, API, and backend programming task types?",
  },
  {
    title: "Framework Effectiveness",
    description:
      "How does the proposed framework’s detection rate of security issues in AI-generated code compare to existing static analysis tools?",
  },
];

const frameworkLayers = [
  {
    title: "OWASP Top 10:2025",
    description:
      "Provides a structured taxonomy for identifying and classifying application security vulnerabilities.",
  },
  {
    title: "AI-Specific Vulnerability Patterns",
    description:
      "Introduces an empirically informed layer for identifying observable security weaknesses associated with AI code generation.",
  },
  {
    title: "CVSS v4.0",
    description:
      "Provides standardized vulnerability severity measurements, with separate researcher-adjusted scores used to evaluate the proposed framework enhancements.",
  },
];

const vulnerabilityPatterns = [
  {
    title: "Training Data Credential Exposure",
    description:
      "Examines potentially sensitive credentials or authentication information appearing within generated code.",
  },
  {
    title: "Incomplete Error Handling Truncation",
    description:
      "Examines missing or incomplete error-handling mechanisms that may introduce security weaknesses.",
  },
  {
    title: "Insecure Default Propagation",
    description:
      "Examines the use of insecure configurations, settings, and default behaviors.",
  },
  {
    title: "Semantic Security Gap",
    description:
      "Examines discrepancies between the intended functionality of code and the security requirements necessary for its implementation.",
  },
];

export default function AIGeneratedCodeSecurityPage() {
  return (
    <main className={styles.page}>
      <Link href="/research" className={styles.backLink}>
        ← All Research Projects
      </Link>

      <header className={styles.hero}>
        <div className={styles.projectMeta}>
          <span>Doctoral Dissertation</span>
          <span>National University</span>

          <span className={styles.status}>{researchStatus}</span>
        </div>

        <h1>Evaluating the Security of AI-Generated Code</h1>

        <p className={styles.subtitle}>
          A Quantitative Study Using a Custom Scoring Framework
        </p>

        <p className={styles.author}>
          Craig A. Stueber · PhD Candidate in Computer Science
        </p>

        <Link href="#research-progress" className={styles.primaryButton}>
          View Research Progress ↓
        </Link>
      </header>

      <section className={styles.question}>
        <h2>
          How can we systematically evaluate the security of AI-generated
          software before it reaches production?
        </h2>
      </section>

      <section className={styles.section}>
        <h2>Research Overview</h2>

        <p>
          Artificial intelligence is transforming how software is designed,
          developed, tested, and deployed. Developers can now generate
          substantial amounts of functional code using natural language
          instructions.
        </p>

        <p>
          However, functional code is not necessarily secure code. AI-generated
          software can contain vulnerabilities that expose organizations,
          developers, and users to significant security risks.
        </p>

        <p>
          This doctoral research investigates the security of AI-generated
          software through the development and empirical evaluation of a
          reproducible vulnerability scoring framework.
        </p>

        <p>
          By combining established software security standards with
          vulnerability patterns informed by research into AI code generation,
          the study seeks to determine whether existing assessment methods can
          be extended to better evaluate AI-generated code.
        </p>
      </section>

      <section id="research-progress" className={styles.section}>
        <h2>Research Progress</h2>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Current Research Update</h3>

            <span className={styles.status}>{researchStatus}</span>
          </div>

          <p>{researchUpdate}</p>
        </div>

        <ol className={styles.timeline}>
          {researchPhases.map((phase, index) => (
            <li
              key={phase}
              className={
                index === currentPhase ? styles.activePhase : undefined
              }
            >
              {phase}

              {index < currentPhase && (
                <span className={styles.completedPhase}>Completed</span>
              )}

              {index === currentPhase && <span>In Progress</span>}
            </li>
          ))}
        </ol>

        <p>
          Data collection is currently underway. Vulnerability assessment and
          statistical analysis will follow the completion of the planned dataset
          of 136 code artifacts. Research findings will be made available
          following the appropriate academic review and approval processes.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Research Methodology</h2>

        <p>
          The study employs a quantitative, constructive research methodology
          with a quasi-experimental, matched-pair design. The constructive
          component involves developing a custom vulnerability scoring
          framework, while the quantitative component evaluates its
          effectiveness through structured comparisons of code artifacts.
        </p>

        <div className={styles.theoryGrid}>
          <article className={styles.card}>
            <h3>34</h3>
            <p>Standardized Programming Tasks</p>
          </article>

          <article className={styles.card}>
            <h3>68</h3>
            <p>Matched Task-Language Pairs</p>
          </article>

          <article className={styles.card}>
            <h3>136</h3>
            <p>Total Planned Code Artifacts</p>
          </article>
        </div>

        <div className={styles.evaluationGrid}>
          <article className={styles.card}>
            <h3>AI-Generated Code</h3>

            <ul className={styles.featureList}>
              <li>68 code artifacts</li>
              <li>Generated using GitHub Copilot</li>
              <li>Standardized programming prompts</li>
              <li>Python and JavaScript</li>
            </ul>
          </article>

          <article className={styles.card}>
            <h3>Human-Written Code</h3>

            <ul className={styles.featureList}>
              <li>68 code artifacts</li>
              <li>Historical open-source repositories</li>
              <li>CodeSearchNet corpus</li>
              <li>Verifiable provenance through 2019</li>
              <li>Functionally matched programming tasks</li>
            </ul>
          </article>
        </div>

        <p>
          Both groups will be evaluated using identical vulnerability assessment
          criteria. The study will examine vulnerability frequency,
          classification, and severity across the selected programming tasks.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Proposed Security Scoring Framework</h2>

        <p>
          The proposed framework combines three complementary components to
          classify, characterize, and quantify software security
          vulnerabilities.
        </p>

        <div className={styles.theoryGrid}>
          {frameworkLayers.map((layer, index) => (
            <article key={layer.title} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.researchNumber}>Layer {index + 1}</span>
              </div>

              <h3>{layer.title}</h3>
              <p>{layer.description}</p>
            </article>
          ))}
        </div>

        <p>
          Standardized CVSS v4.0 Base Scores will be retained independently from
          researcher-adjusted severity scores. This preserves the integrity of
          the existing severity standard while allowing the proposed
          enhancements to be evaluated through sensitivity analysis.
        </p>
      </section>

      <section className={styles.section}>
        <h2>AI-Specific Vulnerability Patterns</h2>

        <p>
          The proposed framework incorporates four observable vulnerability
          patterns informed by empirical research into the security behavior of
          AI code generation systems.
        </p>

        <div className={styles.evaluationGrid}>
          {vulnerabilityPatterns.map((pattern) => (
            <article key={pattern.title} className={styles.card}>
              <h3>{pattern.title}</h3>
              <p>{pattern.description}</p>
            </article>
          ))}
        </div>

        <p>
          Although informed by research into AI-generated code, these patterns
          will be applied consistently to both AI-generated and human-written
          artifacts. Their presence does not independently establish that a
          vulnerability originated from artificial intelligence.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Research Questions</h2>

        <div className={styles.cardList}>
          {researchQuestions.map((question, index) => (
            <article key={question.title} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.researchNumber}>RQ{index + 1}</span>
              </div>

              <h3>{question.title}</h3>
              <p>{question.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Evaluation and Statistical Analysis</h2>

        <div className={styles.evaluationGrid}>
          <article className={styles.card}>
            <h3>Security Evaluation</h3>

            <ul className={styles.featureList}>
              <li>Vulnerability counts</li>
              <li>OWASP vulnerability classification</li>
              <li>Standardized CVSS severity scores</li>
              <li>Researcher-adjusted severity scores</li>
              <li>Comparison against CodeQL</li>
            </ul>
          </article>

          <article className={styles.card}>
            <h3>Statistical Methods</h3>

            <ul className={styles.featureList}>
              <li>Wilcoxon signed-rank test</li>
              <li>Kruskal-Wallis H test</li>
              <li>Descriptive statistical analysis</li>
              <li>Sensitivity analysis</li>
              <li>A priori statistical power analysis</li>
            </ul>
          </article>
        </div>

        <p>
          The analysis will examine differences between code sources,
          vulnerability patterns across programming task types, and the
          detection performance of the proposed framework compared with static
          analysis.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Significance of the Research</h2>

        <p>
          As AI-assisted software engineering becomes more prevalent,
          organizations need reliable methods for evaluating the security of
          generated code before deployment.
        </p>

        <p>
          This research aims to contribute a reproducible approach to
          vulnerability assessment that may inform enterprise security
          practices, AI-assisted development workflows, and future research into
          software security.
        </p>

        <ul className={styles.featureList}>
          <li>AI-assisted software engineering</li>
          <li>Enterprise application security</li>
          <li>Secure software development practices</li>
          <li>AI governance and risk management</li>
          <li>Vulnerability assessment methodologies</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Related Writing</h2>

        <p>
          Explore essays related to AI-generated software, behavioral
          reliability, engineering responsibility, and the security challenges
          of increasingly automated development workflows.
        </p>

        {relatedArticles.length > 0 && (
          <div className={styles.cardList}>
            {relatedArticles.map((article) => (
              <article key={article.href} className={styles.card}>
                <h3>{article.title}</h3>

                <p>{article.description}</p>

                <Link href={article.href} className={styles.articleLink}>
                  Read Article →
                </Link>
              </article>
            ))}
          </div>
        )}

        <Link href="/blog" className={styles.primaryButton}>
          Explore My Writing →
        </Link>
      </section>
    </main>
  );
}
