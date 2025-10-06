import { useCities } from "../Contexts/CitiesContext";

import styles from "./CountryList.module.css";
import Spinner from "./Spinner";
import CountryItem from "./CountryItem";
import Message from "./Message";

function CountryList() {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Spinner />;

  if (!Array.isArray(cities) || cities.length === 0)
    return (
      <Message message="Add your first city by clicking on a city on the map." />
    );

  // Extract unique countries
  const countrySet = new Set();
  const countries = [];

  cities.forEach((city) => {
    if (!countrySet.has(city.country)) {
      countrySet.add(city.country);
      countries.push({ country: city.country, emoji: city.emoji });
    }
  });

  return (
    <div className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem country={country} key={country.country} />
      ))}
    </div>
  );
}

export default CountryList;
