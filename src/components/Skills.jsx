import { skills } from "../data/content";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills & Tech" eyebrow="02.">
      <div className="skills">
        {skills.map((group) => (
          <article key={group.category} className="skills__card">
            <h3 className="skills__category">{group.category}</h3>
            <ul className="skills__list">
              {group.items.map((item) => (
                <li key={item} className="skills__tag">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
