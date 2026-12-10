"use client";

import { useEffect, useState } from "react";

type AboutDetailsData = {
  heading: string;
  stats: { value: string; label: string }[];
  note: string;
};

export default function AboutDetails() {
  const [details, setDetails] = useState<AboutDetailsData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetails() {
      try {
        const response = await fetch("/api/about/details", {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`);
        }

        const result: AboutDetailsData = await response.json();
        if (!controller.signal.aborted) {
          setDetails(result);
        }
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load more details.",
          );
        }
      }
    }

    void loadDetails();
    return () => controller.abort();
  }, []);

  if (error) {
    return <p role="alert">Could not load details: {error}</p>;
  }

  if (!details) {
    return <p>Loading details...</p>;
  }

  return (
    <section className="about-details">
      <h2>{details.heading}</h2>
      <div className="about-stats">
        {details.stats.map((stat) => (
          <div className="about-stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
      <p>{details.note}</p>
    </section>
  );
}
