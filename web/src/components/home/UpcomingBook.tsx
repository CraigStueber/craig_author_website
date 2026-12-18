import Link from "next/link";

import Container from "@/components/ui/Container";

import styles from "./UpcomingBook.module.css";

export default function UpcomingBook() {
  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.meta}>
            <p className={styles.eyebrow}>In Development</p>

            <p className={styles.date}>Aiming for 2028</p>
          </div>

          <div className={styles.content}>
            <h2 className={styles.title}>Understanding the World in Words</h2>

            <p className={styles.lead}>
              Can Artificial Intelligence Understand What It Has Never
              Experienced?
            </p>

            <p className={styles.description}>
              <em>Understanding the World in Words</em> examines the
              relationship between language, experience, knowledge, and
              artificial intelligence. Can a machine develop meaningful
              representations of a world it has encountered only through
              descriptions?
            </p>

            <p className={styles.description}>
              Developed alongside ongoing independent research, the book
              explores what it would mean for artificial intelligence to
              understand the world, what evidence would support that claim, and
              where the limits of learning through language may lie.
            </p>

            <Link
              href="/books/understanding-the-world-in-words"
              className={styles.link}
            >
              Learn about the book
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
