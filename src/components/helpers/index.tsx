import type { ReactElement } from "react";
import { OrbitControls, Stats } from "@react-three/drei";
import { useControls } from "leva";

import { LEVA } from "@/configs/LEVA";
import { SettingsLevaHelpers } from "@/settings/leva/Helpers";

/**
 * Three.js Helpers.
 *
 * @param {any} props
 * @returns {ReactElement}
 */
function Helpers(props: any): ReactElement {
  const { axesHelper, gridHelper, stats } = useControls(
    LEVA.SCHEMA.HELPERS,
    {
      axesHelper: SettingsLevaHelpers.axesHelper(true),
      gridHelper: SettingsLevaHelpers.gridHelper(),
      stats: SettingsLevaHelpers.stats(),
    },
    { collapsed: true, order: LEVA.ORDER.HELPERS },
  );

  return (
    <group name="Helpers" {...props}>
      {axesHelper && <axesHelper />}
      {gridHelper && <gridHelper />}
      {stats && <Stats />}

      <OrbitControls enableDamping={true} enablePan={true} enableZoom={true} />
    </group>
  );
}

export { Helpers };
