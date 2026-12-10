"use client";

import type { ComponentType } from "react";
import { useEffect, useState } from "react";
import type { Author } from "../lib/mock-data";

type AboutContent = {
  intro: string;
  authors: Author[];
};

export default function AboutPageContent() {
  const [content, setContent] = useState<AboutContent | null>(null);
  const [detailsComponent, setDetailsComponent] =
    useState<ComponentType | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAbout() {
      try {
        const response = await fetch("/api/about", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }

        const result: AboutContent = await response.json();
        if (!controller.signal.aborted) {
          setContent(result);
        }
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load the About page.",
          );
        }
      }
    }

    void loadAbout();
    return () => controller.abort();
  }, []);

  async function toggleDetails() {
    if (showDetails) {
      setShowDetails(false);
      return;
    }

    if (detailsComponent) {
      setShowDetails(true);
      return;
    }

    setLoadingDetails(true);
    setDetailsError(null);
    try {
      const { default: AboutDetails } = await import("./about-details");
      setDetailsComponent(() => AboutDetails);
      setShowDetails(true);
    } catch (loadError) {
      setDetailsError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load more details.",
      );
    } finally {
      setLoadingDetails(false);
    }
  }

  const Details = detailsComponent;

  return (
    <section className="about-content">
      {error ? (
        <p role="alert">Could not load About content: {error}</p>
      ) : (
        <div className="about-intro">
          {content ? (
            <>
              <p>{content.intro}</p>
              <h2 className="about-team__heading">The team</h2>
              <div className="about-team">
                {content.authors.map((author, index) => (
                  <div className="about-team__member" key={author.id}>
                    <span
                      className={`author-avatar author-avatar--${index + 1}`}
                      aria-hidden="true"
                    >
                      {author.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <span>{author.name}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p>Loading About content...</p>
          )}
        </div>
      )}

      <button
        className={
          showDetails
            ? "button-link about-details-toggle is-expanded"
            : "button-link about-details-toggle"
        }
        type="button"
        onClick={toggleDetails}
        disabled={loadingDetails}
        aria-expanded={showDetails}
        aria-controls="about-details-content"
      >
        {loadingDetails
          ? "Loading details..."
          : showDetails
            ? "Hide details"
            : "View more details"}
      </button>

      {detailsError && <p role="alert">{detailsError}</p>}
      <div id="about-details-content" hidden={!showDetails}>
        {Details && <Details />}
      </div>
    </section>
  );
}
