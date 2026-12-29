import { create } from "zustand";
import type { Filter } from "@/lib/applications-filter";

type State = {
  filter: Filter;
  setFilter: (filter: Filter) => void;
};

/**
 * The filter on the applications page, kept in memory so chips, map clicks and typing filter without a request.
 * Never persisted; the URL is kept in step by the browser component.
 */
export const useApplicationsFilter = create<State>()((set) => ({
  filter: { country: undefined, group: undefined, q: "" },
  setFilter: (filter) => set({ filter }),
}));
