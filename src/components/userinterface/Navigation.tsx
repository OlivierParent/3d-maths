import type { ReactElement } from "react";
import { NavLink } from "react-router";

import { NAVIGATION } from "@/configs/NAVIGATION";

import styles from "./Navigation.module.css";

/**
 * Navigation menu.
 *
 * @returns {ReactElement}
 */

function UserInterfaceNavigation(): ReactElement {
  return (
    <nav className={styles["nav"]}>
      <ul>
        {NAVIGATION.ITEMS.map((navigationItem) => (
          <li key={navigationItem.to}>
            <NavLink
              className={({ isActive }) =>
                [styles["nav__item"], isActive ? styles["-active"] : undefined]
                  .join(" ")
                  .trim()
              }
              to={navigationItem.to}
            >
              {navigationItem.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { UserInterfaceNavigation };
