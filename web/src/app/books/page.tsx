import type { Metadata } from "next";

import BookCard from "@/components/books/BookCard";
import Container from "@/components/ui/Container";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Books by Craig A. Stueber, including The Comfortable Apocalypse and Understanding the World in Words.",
};

export default function BooksPage() {
  return (
    <main>
      <section className={styles.hero}>
        <Container>
          <p className={styles.eyebrow}>Books</p>

          <h1 className={styles.heading}>
            Technology changes what we can do.
            <br />
            These books ask what it changes in us.
          </h1>

          <p className={styles.introduction}>
            Craig A. Stueber writes about artificial intelligence, automation,
            human judgment, and what it means to understand the world in an age
            of increasingly capable machines.
          </p>
        </Container>
      </section>

      <section className={styles.catalog}>
        <Container>
          <BookCard
            title="The Comfortable Apocalypse"
            subtitle="When Survival Isn't the Problem. Irrelevance Is."
            status="Coming 2027"
            description="A book about a future that does not arrive through collapse, but through successful systems that make human participation increasingly optional. The Comfortable Apocalypse examines what convenience, automation, and artificial intelligence can quietly displace, and how we can preserve agency without rejecting progress."
            href="/books/comfortable-apocalypse"
            featured
          />

          <BookCard
            title="Understanding the World in Words"
            subtitle="Can Artificial Intelligence Understand What It Has Never Experienced?"
            status="In Development · Aiming for 2028"
            description="An exploration of language, experience, knowledge, and machine understanding. Developed alongside ongoing independent research, the book asks whether linguistic information alone can support meaningful representations of a world an artificial intelligence has never directly experienced."
            href="/books/understanding-the-world-in-words"
          />
        </Container>
      </section>
    </main>
  );
}
