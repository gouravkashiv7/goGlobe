// Uses the same styles as Product
import PageNav from "../components/PageNav";
import styles from "./Product.module.css";

export default function Product() {
  return (
    <main className={styles.product}>
      <PageNav />
      <section>
        <img src="img-2.jpg" alt="overview of a large city with skyscrapers" />
        <div>
          <h2>
            Embark on your global journey.
            <br />
            GoGlobe is free to start.
          </h2>
          <p>
            Explore the world, track your travels, and relive your adventures.
            GoGlobe helps you document every city you visit — all at no cost.
          </p>
        </div>
        {/*<img
          src="travel-map.jpg"
          alt="Traveler exploring a world map with pins and markers"
        / */}
      </section>
    </main>
  );
}
