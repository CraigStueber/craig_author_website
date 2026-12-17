import type { Metadata } from "next";
import Link from "next/link";
import styles from "../project.module.css";

export const metadata: Metadata = {
  title: "Understanding the World in Words | Craig Stueber",
  description:
    "An empirical investigation into the sufficiency of linguistic information for emergent world models in artificial neural networks.",
};

// Update these as the research progresses.

const researchStatus = "Research Planning";

const currentPhase = 0;

const researchUpdate =
  "The study is currently in the research design phase. The theoretical foundations, competing hypotheses, and experimental methodology are being developed prior to implementation of the simulated environment.";

const researchPhases = [
  "Literature review and research design",
  "Experimental environment development",
  "Preliminary experimentation and validation",
  "Research preregistration",
  "Confirmatory experiments",
  "Statistical analysis and interpretation",
  "Publication",
];

interface RelatedArticle {
  title: string;
  description: string;
  href: string;
}

const relatedArticles: RelatedArticle[] = [];

const researchQuestions = [
  {
    title: "Information Modality",
    description:
      "How does the presentation of information through text or images affect the development of functional world models?",
  },
  {
    title: "Information Completeness",
    description:
      "How does withholding directly observable environmental information affect world-model development?",
  },
  {
    title: "Modality and Completeness",
    description:
      "Does the relative effectiveness of linguistic and visual learning change when environmental information is incomplete?",
    primary: true,
  },
  {
    title: "Behavioral and Internal Evidence",
    description:
      "Do a model's observable behaviors and internal representations provide consistent evidence of world-model development?",
  },
  {
    title: "Learning Efficiency",
    description:
      "How does the quantity of training data influence differences between linguistic and visual learning?",
  },
];

const theoreticalAccounts = [
  {
    title: "The Information Account",
    description:
      "The information available to a model matters more than the format in which that information is presented.",
  },
  {
    title: "The Format Account",
    description:
      "Visual representations provide a learning advantage even when linguistic and visual observations contain equivalent environmental information.",
  },
  {
    title: "The Format-Under-Uncertainty Account",
    description:
      "Visual representations become increasingly advantageous when environmental information must be inferred rather than directly observed.",
  },
];

export default function UnderstandingTheWorldInWordsPage() {
  return (
    <main className={styles.page}>
      <Link href="/research" className={styles.backLink}>
        ← All Research Projects
      </Link>

      <header className={styles.hero}>
        <div className={styles.projectMeta}>
          <span>Independent Research</span>
          <span>2026–2027</span>
          <span className={styles.status}>{researchStatus}</span>
        </div>

        <h1>Understanding the World in Words</h1>

        <p className={styles.subtitle}>
          An Empirical Investigation into the Sufficiency of Linguistic
          Information for Emergent World Models
        </p>

        <p className={styles.author}>Craig Stueber</p>

        <Link href="#research-progress" className={styles.primaryButton}>
          View Research Progress ↓
        </Link>
      </header>

      <section className={styles.question}>
        <h2>
          Can artificial intelligence learn how a world works through language
          alone?
        </h2>
      </section>

      <section className={styles.section}>
        <h2>Research Overview</h2>

        <p>
          Humans regularly acquire knowledge about things they have never
          directly experienced. Through language, we learn about distant places,
          historical events, physical phenomena, and relationships between
          objects.
        </p>

        <p>
          But can an artificial neural network develop functional
          representations of an environment using linguistic observations alone?
          Or does the development of these representations depend on access to
          visual information?
        </p>

        <p>
          This research investigates whether differences between linguistic and
          visual learning arise from the information available to a model, the
          format in which that information is presented, or an interaction
          between these factors.
        </p>

        <p>
          The study does not attempt to establish consciousness, sentience, or
          human-equivalent understanding. Instead, it examines whether neural
          networks can acquire and apply internal representations of
          environmental structure under controlled experimental conditions.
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
          Experimental results are not yet available. The primary outcome
          measures, statistical methods, and decision criteria will be
          preregistered before confirmatory experimentation.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Experimental Design</h2>

        <p>
          The study will use a controlled 2 × 2 factorial experimental design,
          independently manipulating information modality and information
          completeness within a simulated environment.
        </p>

        <div className={styles.tableWrapper}>
          <table className={styles.experimentTable}>
            <thead>
              <tr>
                <th scope="col">Modality</th>
                <th scope="col">Complete Information</th>
                <th scope="col">Incomplete Information</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Linguistic</th>
                <td>Complete textual observations</td>
                <td>Partial textual observations</td>
              </tr>
              <tr>
                <th scope="row">Visual</th>
                <td>Complete visual observations</td>
                <td>Partial visual observations</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          All four conditions will observe the same underlying simulated
          environment. Information omitted from incomplete observations will
          remain recoverable in principle through observation histories.
        </p>

        <ul className={styles.featureList}>
          <li>Controlled simulated environment</li>
          <li>Information-matched observations across modalities</li>
          <li>Neural networks trained from scratch</li>
          <li>Common core model architecture and prediction targets</li>
          <li>Multiple training dataset sizes and random seeds</li>
          <li>Behavioral and internal representation evaluation</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Research Questions</h2>

        <div className={styles.cardList}>
          {researchQuestions.map((question, index) => (
            <article
              key={question.title}
              className={`${styles.card} ${
                question.primary ? styles.primaryCard : ""
              }`}
            >
              <div className={styles.cardHeader}>
                <span className={styles.researchNumber}>RQ{index + 1}</span>

                {question.primary && (
                  <span className={styles.status}>
                    Primary Research Question
                  </span>
                )}
              </div>

              <h3>{question.title}</h3>
              <p>{question.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Competing Theoretical Accounts</h2>

        <p>
          Rather than assuming a particular outcome, the study evaluates three
          competing explanations of how environmental representations emerge.
        </p>

        <div className={styles.theoryGrid}>
          {theoreticalAccounts.map((account) => (
            <article key={account.title} className={styles.card}>
              <h3>{account.title}</h3>
              <p>{account.description}</p>
            </article>
          ))}
        </div>

        <p>
          Findings that contradict all three accounts, including an advantage
          for linguistic representations, will also be considered.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Evaluating World Models</h2>

        <div className={styles.evaluationGrid}>
          <article className={styles.card}>
            <h3>Behavioral Evaluation</h3>

            <ul className={styles.featureList}>
              <li>Predictive accuracy</li>
              <li>World-model coherence</li>
              <li>Generalization to unfamiliar scenarios</li>
            </ul>
          </article>

          <article className={styles.card}>
            <h3>Internal Evaluation</h3>

            <ul className={styles.featureList}>
              <li>Representation probing</li>
              <li>Environmental state reconstruction</li>
              <li>Controlled interventions on neural activations</li>
            </ul>
          </article>
        </div>

        <p>
          Predictive accuracy alone does not establish that a network has
          developed a functional world model. The study will also examine
          whether internal representations contribute meaningfully to model
          behavior.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Related Writing</h2>

        <p>
          Throughout the course of this investigation, I will publish essays
          exploring its theoretical foundations, experimental decisions,
          challenges, and findings.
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
