import { Link } from "react-router-dom";
import styles from "./Homepage.module.css";
import PageNav from "../components/PageNav";

export default function Homepage() {
  return (
    <main className={styles.homepage}>
      <PageNav />
      <section>
        <h1>
          Mark your global adventures.
          <br />
          GoGlobe keeps track of every place you explore.
        </h1>
        <h2>
          A world map that logs your travels to every city and country. Never
          forget your journeys, and share your adventures with friends around
          the globe.
        </h2>
        <Link to="/login" className="cta">
          Start Exploring Now
        </Link>
      </section>
    </main>
  );
}
