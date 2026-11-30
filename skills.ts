import {
  SiPython,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiApachespark,
  SiPostgresql,
  SiFastapi,
  SiDocker,
  SiGooglecloud,
} from "react-icons/si";
import { HiCpuChip, HiCube, HiCodeBracket } from "react-icons/hi2";

export type SkillLevel = "Expert" | "Advanced" | "Intermediate";

export type Skill = {
  id: number;
  name: string;
  icon: React.ElementType;
  level: SkillLevel;
  experience: string;
};

// Shown in the About section.
export const techStack = [
  { name: "Python", icon: SiPython },
  { name: "FastAPI", icon: SiFastapi },
  { name: "Scikit-learn", icon: SiScikitlearn },
  { name: "Pandas", icon: SiPandas },
  { name: "Docker", icon: SiDocker },
  { name: "PyTorch", icon: SiPytorch },
];

// NOTE: the Skills section looks these up by exact `name`, so keep the names.
// Levels and experience are self-assessments: adjust them to be true for you.
export const skills: Skill[] = [
  { id: 1, name: "Python", icon: SiPython, level: "Advanced", experience: "2+ years" },
  { id: 2, name: "Machine Learning", icon: HiCpuChip, level: "Advanced", experience: "2+ years" },
  { id: 3, name: "Deep Learning", icon: HiCube, level: "Intermediate", experience: "1+ year" },
  { id: 4, name: "Data Structures & Algo", icon: HiCodeBracket, level: "Intermediate", experience: "2+ years" },
  { id: 5, name: "SQL & PostgreSQL", icon: SiPostgresql, level: "Intermediate", experience: "1+ year" },
  { id: 6, name: "Pandas & NumPy", icon: SiPandas, level: "Advanced", experience: "2+ years" },
  { id: 7, name: "TensorFlow / Keras", icon: SiTensorflow, level: "Intermediate", experience: "1+ year" },
  { id: 8, name: "PyTorch", icon: SiPytorch, level: "Intermediate", experience: "1+ year" },
  { id: 9, name: "FastAPI", icon: SiFastapi, level: "Advanced", experience: "1+ year" },
  { id: 10, name: "Apache Spark", icon: SiApachespark, level: "Intermediate", experience: "Learning" },
  { id: 11, name: "MLOps & Docker", icon: SiDocker, level: "Intermediate", experience: "1+ year" },
  { id: 12, name: "Cloud Platforms", icon: SiGooglecloud, level: "Intermediate", experience: "Learning" },
];
