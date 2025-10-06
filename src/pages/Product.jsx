import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <img
          src="img-1.jpg"
          alt="person with dog overlooking mountain with sunset"
        />
        <div>
          <h2>About GoGlobe</h2>
          <p>
            GoGlobe helps you track your global adventures with ease. Mark every
            city you visit, log your journeys, and relive your experiences
            anytime.
          </p>
          <p>
            Share your travels with friends, discover new destinations, and make
            your personal map a visual record of your explorations around the
            world — completely free to start.
          </p>
        </div>
      </section>
    </main>
  );
}
