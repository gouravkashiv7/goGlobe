import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";
import CityList from "./CityList";
import Footer from "./Footer";
import Logo from "./Logo";
import styles from "./SideBar.module.css";

function SideBar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />

      <Outlet />
      <Footer />
    </div>
  );
}

export default SideBar;
