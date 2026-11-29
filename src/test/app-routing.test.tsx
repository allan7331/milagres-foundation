import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { siteNavigation } from "@/components/site-shell";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches each approved Stage 4 page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const pages = [
      ["/about", "/about"],
      ["/work", "/work"],
      ["/stories", "/stories"],
      ["/get-involved", "/get-involved"],
      ["/transparency", "/transparency"],
      ["/contact", "/contact"],
    ] as const;

    for (const [path, routeId] of pages) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, `expected ${path} to match ${routeId}`).toBe(routeId);
    }
  });

  it("keeps every shared navigation destination connected to a page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const destinations = [...siteNavigation.map((item) => item.to), "/get-involved"] as const;

    for (const path of destinations) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, `expected shared navigation destination ${path} to resolve`).not.toBe(rootRouteId);
    }
  });
});
