/** The visible page path, without query parameters or fragments. */
export function currentLeadRoute() {
  return typeof window === "undefined" ? "" : window.location.pathname;
}

export function withLeadRoute<T extends Record<string, any>>(body: T) {
  const route = currentLeadRoute();
  if (!route) return body;
  return {
    ...body,
    extraDetails: { ...(body.extraDetails || {}), currentRoute: route },
  };
}
