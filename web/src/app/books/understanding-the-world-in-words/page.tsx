import type { Metadata } from "next";
import Link from "next/link";

import BookHero from "@/components/books/BookHero";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import Container from "@/components/ui/Container";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Understanding the World in Words",
  description:
    "Understanding the World in Words by Craig A. Stueber. An exploration of language, world models, experience, and what it means for artificial intelligence to understand the world.",
};

const parts = [
  {
    number: "I",
    title: "A World Described",
    description:
      "Language allows us to communicate knowledge about places, events, and experiences beyond our own. What information about the world do words actually preserve, and what do they leave behind?",
  },
  {
    number: "II",
    title: "The Problem of Understanding",
    description:
      "What separates the manipulation of symbols from meaningful representation? The book examines the relationship between language, experience, and knowledge without assuming that understanding requires consciousness.",
  },
  {
    number: "III",
    title: "Building a World from Words",
    description:
      "Artificial intelligence can learn patterns from language. But can those patterns support coherent internal representations of environments, relationships, and the consequences of change?",
  },
  {
    number: "IV",
    title: "Putting Understanding to the Test",
    description:
      "Drawing on ongoing independent research, this part examines how we might distinguish successful prediction from a functional world model, and how the amount and form of available information affect what a system can learn.",
  },
  {
    number: "V",
    title: "What It Means to Understand",
    description:
      "The final part explores what the evidence may tell us about machine understanding, where uncertainty remains, and what those distinctions mean for the systems we increasingly rely upon.",
  },
];

const questions = [
  {
    title: "Language",
    description:
      "How much of the structure of the world can be communicated through words alone?",
  },
  {
    title: "Experience",
    description:
      "Must a system directly experience the world to develop useful representations of it?",
  },
  {
    title: "Meaning",
    description:
      "What distinguishes manipulating symbols from using them to represent something beyond themselves?",
  },
  {
    title: "World Models",
    description:
      "Can a system learn coherent representations of environments, their relationships, and how they change?",
  },
  {
    title: "Evidence",
    description:
      "How can we distinguish convincing behavior from internal representations that actually support prediction and reasoning?",
  },
  {
    title: "Limits",
    description:
      "Which limitations arise from language itself, and which arise because the necessary information was never provided?",
  },
];

export default function UnderstandingTheWorldInWordsPage() {
  return (
    <main>
      <BookHero
        eyebrow="In Development · Aiming for 2028"
        title="Understanding the World in Words"
        subtitle="Can Artificial Intelligence Understand What It Has Never Experienced?"
        description="A book about language, knowledge, experience, and the nature of artificial intelligence. It asks whether a system can develop an understanding of a world it has encountered only through descriptions of that world."
        visualTitle={["Understanding", "the World", "in Words"]}
        visualSubtitle={[
          "Can artificial intelligence",
          "understand what it has",
          "never experienced?",
        ]}
      />

      <section className={styles.overview}>
        <Container className={styles.overviewInner}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>The Question</p>

            <h2>
              Can a machine learn about the world without ever directly
              experiencing it?
            </h2>
          </div>

          <div className={styles.overviewCopy}>
            <p className={styles.lead}>
              Human beings know far more about the world than they have
              personally experienced.
            </p>

            <p>
              We learn about distant planets, historical events, unfamiliar
              cultures, and places we have never visited. Language allows us to
              build knowledge that extends beyond our own experiences.
            </p>

            <p>
              That does not mean human learning and machine learning are
              equivalent. Human knowledge develops alongside sensory experience,
              action, and interaction with the world. The question is whether
              language alone can provide enough information for an artificial
              system to develop useful representations of its own.
            </p>

            <p>
              <em>Understanding the World in Words</em> explores that
              possibility, not by assuming machines understand or that they
              cannot, but by asking what would count as meaningful evidence of
              understanding.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.relationship}>
        <Container>
          <div className={styles.relationshipInner}>
            <p className={styles.relationshipLabel}>
              Prediction and Understanding
            </p>

            <blockquote>
              A machine can describe a world it has never seen.
              <br />
              What would it take to show that it understands it?
            </blockquote>

            <p>
              A correct answer is evidence of successful performance. Whether
              that performance depends on a coherent representation of the world
              is a separate question, and one that requires more than examining
              an answer in isolation.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.journey}>
        <Container>
          <div className={styles.journeyHeader}>
            <p className={styles.eyebrow}>Inside the Book</p>

            <h2>From language to an understanding of the world.</h2>

            <p>
              The book begins with how knowledge is communicated through
              language, examines competing accounts of machine understanding,
              and explores how empirical research can help distinguish between
              them.
            </p>
          </div>

          <div className={styles.parts}>
            {parts.map((part) => (
              <article key={part.number} className={styles.part}>
                <p className={styles.partNumber}>{part.number}</p>

                <div>
                  <h3>{part.title}</h3>
                  <p>{part.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.questions}>
        <Container>
          <div className={styles.questionsHeader}>
            <p className={styles.eyebrow}>Questions the Book Explores</p>

            <h2>
              What does it mean to understand a world you have never
              experienced?
            </h2>
          </div>

          <div className={styles.questionGrid}>
            {questions.map((question) => (
              <article key={question.title} className={styles.question}>
                <h3>{question.title}</h3>
                <p>{question.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.closing}>
        <Container className={styles.closingInner}>
          <p className={styles.eyebrow}>The Research Behind the Book</p>

          <h2>
            Whether machines can understand the world through language is a
            question to investigate, not an answer to assume.
          </h2>

          <div className={styles.closingCopy}>
            <p>
              The book is being developed alongside the independent research
              project{" "}
              <em>
                Understanding the World in Words: An Empirical Investigation
                into the Sufficiency of Linguistic Information for Emergent
                World Models.
              </em>
            </p>

            <p>
              The study will investigate how information modality and
              completeness affect the development of functional world models in
              controlled environments. It will examine both observable behavior
              and internal representations to better understand what the systems
              have learned.
            </p>

            <p>
              The book will build on that work while exploring its broader
              implications for artificial intelligence, human knowledge, and our
              understanding of intelligence itself. Its conclusions will follow
              the evidence, including evidence that challenges the ideas that
              inspired the research.
            </p>

            <p>
              <Link href="/research">Explore the ongoing research →</Link>
            </p>
          </div>
        </Container>
      </section>

      <NewsletterSignup />
    </main>
  );
}
