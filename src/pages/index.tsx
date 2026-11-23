import type { ReactElement } from "react";
import type { RoutesProps } from "react-router";
import { Navigate, Route, Routes } from "react-router";

import { CubesPage } from "@/pages/CubesPage";
import { NAVIGATION } from "@/configs/NAVIGATION";
import { TrianglesPage } from "@/pages/TrianglesPage";

/**
 * Router and pages.
 *
 * @param {RoutesProps} props
 * @returns {ReactElement}
 */
function Pages(props: RoutesProps): ReactElement {
  const allPath = "*";
  const homePath = NAVIGATION.PATH.TRIANGLES;
  const rootPath = "/";

  return (
    <Routes {...props}>
      <Route element={<Navigate to={rootPath} />} path={allPath} />
      <Route element={<Navigate to={homePath} />} path={rootPath} />

      <Route element={<CubesPage />} path={NAVIGATION.PATH.CUBES} />
      <Route element={<TrianglesPage />} path={NAVIGATION.PATH.TRIANGLES} />
    </Routes>
  );
}

export { Pages };
