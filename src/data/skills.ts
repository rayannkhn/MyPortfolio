import {
  SiPython,
  SiCplusplus,
  SiDart,
  SiJavascript,
  SiFlutter,
  SiReact,
  SiExpress,
  SiScikitlearn,
  SiPandas,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiFirebase,
  SiPostgresql,
  SiGit,
  SiFigma,
  SiUbuntu,
  SiUnity,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
} from "react-icons/si";

import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Languages",
    skills: [
      { name: "Python", icon: SiPython },
      { name: "C++", icon: SiCplusplus },
      { name: "Dart", icon: SiDart },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
    ],
  },
  {
    sectionName: "Frameworks & Libraries",
    skills: [
      { name: "Flutter", icon: SiFlutter },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Express.js", icon: SiExpress },
    ],
  },
  {
    sectionName: "AI & ML",
    skills: [
      { name: "scikit-learn", icon: SiScikitlearn },
      { name: "pandas", icon: SiPandas },
      { name: "Machine Learning Pipelines", icon: SiPython },
      { name: "Linear Regression", icon: SiPython },
    ],
  },
  {
    sectionName: "Databases & BaaS",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Firebase", icon: SiFirebase },
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "SQLite", icon: SiSqlite },
    ],
  },
  {
    sectionName: "Tools & OS",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "Figma", icon: SiFigma },
      { name: "Ubuntu", icon: SiUbuntu },
      { name: "Unity 3D", icon: SiUnity },
    ],
  },
];
