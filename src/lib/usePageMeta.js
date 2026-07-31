import { useEffect } from "react";

/**
 * Keeps `<title>` and the description/OG meta tags in sync per route. Small
 * enough not to warrant a helmet dependency for a three-page site.
 */
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;

    if (description) {
      const selectors = [
        'meta[name="description"]',
        'meta[property="og:description"]',
      ];
      for (const selector of selectors) {
        document.querySelector(selector)?.setAttribute("content", description);
      }
    }

    if (title) {
      document
        .querySelector('meta[property="og:title"]')
        ?.setAttribute("content", title);
    }
  }, [title, description]);
}
