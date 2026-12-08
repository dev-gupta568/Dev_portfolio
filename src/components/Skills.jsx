import React from "react";

const skills = [
  "Creative code",
  "React.js",
  "Motion design",
  "JavaScript",
  "Three.js",
  "Digital craft",
];

const skills2 = [
  "HTML",
  "CSS",
  "Tailwind",
  "Bootstrap",
  "React.js",
  "Next.js",
  "Node.js",
];

function Skills() {
  const renderSkills = (items) => items.map((skill) => (
    <span className="marquee-word" key={skill}>{skill} <i>✳</i></span>
  ));

  return (
    <section className="marquee-section" id="skills" aria-label="Skills and technologies">
      <div className="marquee" id="marquee-right-to-left">
        <div className="marquee-group">{renderSkills(skills)}</div>
        <div className="marquee-group" aria-hidden="true">{renderSkills(skills)}</div>
      </div>
      <div className="marquee" id="marquee-left-to-right">
        <div className="marquee-group">{renderSkills(skills2)}</div>
        <div className="marquee-group" aria-hidden="true">{renderSkills(skills2)}</div>
      </div>
    </section>
  );
}

export default Skills;
