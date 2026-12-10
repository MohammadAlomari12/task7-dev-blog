import type { ReactNode } from "react";

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <section className="about-banner">
        <div className="about-banner__inner">
          <h1>About devblog</h1>
          <p>Written by developers, for developers.</p>
        </div>
      </section>
      {children}
    </>
  );
}
