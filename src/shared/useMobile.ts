import { useSyncExternalStore } from "react";
const mobileQuery = matchMedia("(max-width:760px)");
function subscribe(fn: () => void) {
  mobileQuery.addEventListener("change", fn);
  return () => mobileQuery.removeEventListener("change", fn);
}
export function useMobile() {
  return useSyncExternalStore(subscribe, () => mobileQuery.matches);
}
