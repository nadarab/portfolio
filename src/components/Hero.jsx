import { useEffect, useState } from "react";
import { profile, socials } from "../data/content";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  const roles = profile.roles?.length ? profile.roles : ["Developer"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (roles.length < 2) return;
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      2600
    );
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__greeting">Hi, my name is</p>
        <h1 className="hero__name">{profile.name}</h1>
        <h2 className="hero__role">
          <span key={roleIndex} className="hero__role-text">
            {roles[roleIndex]}
          </span>
        </h2>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            View My Work
          </a>
          <a href="#contact" className="btn btn--ghost">
            Get In Touch
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download={`${profile.name.replace(/\s+/g, "_")}_Resume.pdf`}
              className="btn btn--ghost"
            >
              Download CV
            </a>
          )}
        </div>

        <SocialLinks socials={socials} className="hero__socials" />
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to about">
        <span className="hero__scroll-dot" />
      </a>
    </section>
  );
}
