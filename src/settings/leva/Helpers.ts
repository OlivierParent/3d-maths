export namespace SettingsLevaHelpers {
  export const axesHelper = (value: boolean = false) => ({
    label: "Axes",
    value,
  })

  export const gridHelper = (value: boolean = false) => ({
    label: "Grid",
    value,
  })

  export const stats = (value: boolean = false) => ({ label: "Stats", value })
}
