import type { ReactElement } from "react";
import { Leva } from "leva";
import { HashRouter as Router } from "react-router";

import { Pages } from "@/pages";
import { UserInterfaceNavigation as Navigation } from "@/components/userinterface/Navigation";

import "@/styles/main.css";

/**
 * App.
 *
 * @returns {ReactElement}
 */
function App(): ReactElement {
  return (
    <Router>
      <Leva
        collapsed={false}
        fill={false}
        flat={false}
        hidden={false}
        oneLineLabels={false}
        titleBar={false}
      />
      <Navigation />
      <Pages />
    </Router>
  );
}

export { App };
