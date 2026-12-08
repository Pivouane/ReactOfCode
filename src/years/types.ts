import type React from "react";

export type Year = {
  challenges: Record<string, () => React.JSX.Element>;
  endDate: number;
};
