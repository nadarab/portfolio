import { useScrollReveal } from "../hooks/useScrollReveal";

/**
 * A page section with a scroll-reveal animation and optional heading.
 */
export default function Section({ id, title, eyebrow, children }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id={id} className="section">
      <div
        ref={ref}
        className={`section__inner reveal ${isVisible ? "reveal--visible" : ""}`}
      >
        {title && (
          <header className="section__header">
            {eyebrow && <span className="section__eyebrow">{eyebrow}</span>}
            <h2 className="section__title">{title}</h2>
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
