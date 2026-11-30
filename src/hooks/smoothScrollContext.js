import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
