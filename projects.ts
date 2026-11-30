import {
  HiOutlineSparkles,
  HiOutlineChartBar,
  HiOutlineDocumentText,
  HiOutlineSquares2X2,
} from "react-icons/hi2";

export type Category = "All" | "AI/ML" | "Analytics" | "NLP";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  category: Category;
  technologies: string[];
  metrics: string;
  /** Only set when a live deployment exists. */
  demoUrl?: string;
  githubUrl: string;
};

const GITHUB = "https://github.com/Swastiswain";

export const projects: Project[] = [
  {
    id: 1,
    title: "AI Resume Analyzer",
    description:
      "Upload a PDF resume and get an AI-generated score out of 100, a professional summary, detected skills, strengths, weaknesses, improvement tips and recommended job roles.",
    image: "/projects/project1.webp",
    category: "NLP",
    technologies: ["Python", "Streamlit", "LangChain", "Google Gemini"],
    metrics: "Resume scored out of 100 with role recommendations",
    githubUrl: `${GITHUB}/resume-analyzer-ai`,
  },
  {
    id: 2,
    title: "Movie Recommendation System",
    description:
      "Content-based recommender that finds similar movies using NLP text processing, TF-IDF vectors and cosine similarity, with posters and ratings pulled from the OMDb API.",
    image: "/projects/project2.webp",
    category: "NLP",
    technologies: ["Python", "Scikit-learn", "NLTK", "FastAPI"],
    metrics: "TF-IDF + cosine similarity recommendations",
    githubUrl: `${GITHUB}/movie_recommendation_system`,
  },
  {
    id: 3,
    title: "Causal Risk Desk",
    description:
      "FastAPI dashboard demonstrating causal targeting for a fraud-notice email. Estimates individual treatment effect (uplift) on synthetic customers and compares targeting strategies on held-out data.",
    image: "/projects/project3.webp",
    category: "Analytics",
    technologies: ["Python", "FastAPI", "Uplift Modeling", "Docker"],
    metrics: "Risk-score vs T-learner vs X-learner comparison",
    githubUrl: `${GITHUB}/Causal_Model`,
  },
  {
    id: 4,
    title: "Multi-Agent Chatbot",
    description:
      "Chatbot where a coordinator agent plans a query, splits it into subtasks, routes them to specialized agents and merges the results into one coherent answer.",
    image: "/projects/project4.webp",
    category: "AI/ML",
    technologies: ["Python", "LLM Agents", "Multi-Agent Orchestration"],
    metrics: "Planner-to-agent routing for multi-step queries",
    githubUrl: `${GITHUB}/multi_agent_chatbot`,
  },
  {
    id: 5,
    title: "Course Assistant Chatbot",
    description:
      "Retrieval-augmented course assistant with a RAG pipeline, a graph-based conversation flow and a chat UI, built to answer questions from course material.",
    image: "/projects/project5.webp",
    category: "AI/ML",
    technologies: ["Python", "RAG", "LLM Workflows"],
    metrics: "RAG pipeline with graph-based flow",
    githubUrl: `${GITHUB}/course-assistant-chatbot`,
  },
  {
    id: 6,
    title: "Multi-Bot Chatbot",
    description:
      "Full-stack app with specialized bots for jokes, quotes, dictionary lookups and currency conversion, using intent classification, Groq-powered responses and SQLite chat history.",
    image: "/projects/project6.webp",
    category: "AI/ML",
    technologies: ["FastAPI", "React", "Vite", "Groq"],
    metrics: "4 specialized bots with intent routing",
    githubUrl: `${GITHUB}/multibot-project`,
  },
];

export const categories: Category[] = ["All", "AI/ML", "Analytics", "NLP"];

export const categoryIcons: Record<Category, React.ElementType> = {
  All: HiOutlineSquares2X2,
  "AI/ML": HiOutlineSparkles,
  Analytics: HiOutlineChartBar,
  NLP: HiOutlineDocumentText,
};
