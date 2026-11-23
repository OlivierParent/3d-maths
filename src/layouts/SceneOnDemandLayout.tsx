import type { ReactElement } from "react";
import { Canvas } from "@react-three/fiber";
import { useControls } from "leva";

import type { LayoutProps } from "@/types/LayoutProps";
import { Helpers } from "@/components/helpers";
import { FRAMELOOPS } from "@/configs/FRAMELOOPS";
import { LEVA } from "@/configs/LEVA";
import { SettingsLevaCanvas } from "@/settings/leva/Canvas";

/**
 * Layout for a default scene with render on demand.
 *
 * @param {LayoutProps}
 * @returns {ReactElement}
 */
function SceneOnDemandLayout({ children }: LayoutProps): ReactElement {
  const { flat, frameloop, linear, shadows } = useControls(
    LEVA.SCHEMA.CANVAS,
    {
      flat: SettingsLevaCanvas.flat(),
      frameloop: SettingsLevaCanvas.frameloop(FRAMELOOPS.DEMAND),
      linear: SettingsLevaCanvas.linear(),
      shadows: SettingsLevaCanvas.shadows(),
    },
    { collapsed: true, color: undefined, order: LEVA.ORDER.CANVAS },
  );

  return (
    <Canvas
      camera={{ zoom: 150 }}
      flat={flat}
      frameloop={frameloop}
      linear={linear}
      orthographic={true}
      shadows={shadows}
    >
      {children}
      <Helpers />
    </Canvas>
  );
}

export { SceneOnDemandLayout };
