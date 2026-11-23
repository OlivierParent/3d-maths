import type { NavigationItem } from "@/types/NavigationItem";

export namespace NAVIGATION {
  export enum PATH {
    ALL = "*",
    CUBES = "cubes",
    ROOT = "/",
    TRIANGLES = "triangles",
  }
  export const ITEMS: Array<NavigationItem> = [
    {
      label: "Cubes",
      to: PATH.CUBES,
    },
    {
      label: "Triangles",
      to: PATH.TRIANGLES,
    },
  ];
}
