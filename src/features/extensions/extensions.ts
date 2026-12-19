import data from "./data.json";

export const initialExtensions = data.map(({ isActive, ...extension }) => ({
  ...extension,
  active: isActive,
}));
export type Extension = (typeof initialExtensions)[number];
