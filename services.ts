import { IconType } from "react-icons";
import {
  HiOutlineCpuChip,
  HiOutlineChatBubbleLeftRight,
  HiOutlineChartBar,
  HiOutlineCloud,
  HiOutlineSparkles,
  HiOutlineCircleStack,
} from "react-icons/hi2";

export type Service = {
  id: number;
  icon: IconType;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: 1,
    icon: HiOutlineChatBubbleLeftRight,
    title: "LLM Chatbots & RAG",
    description:
      "Building context-aware chatbots and retrieval-augmented assistants that answer from your own documents and data.",
  },
  {
    id: 2,
    icon: HiOutlineSparkles,
    title: "Multi-Agent AI Systems",
    description:
      "Designing agent workflows where a coordinator plans tasks, routes them to specialized agents and combines the results.",
  },
  {
    id: 3,
    icon: HiOutlineCpuChip,
    title: "NLP & Recommendation Systems",
    description:
      "Text processing, similarity search and recommendation engines using TF-IDF, embeddings and classical machine learning.",
  },
  {
    id: 4,
    icon: HiOutlineChartBar,
    title: "Causal & Predictive Analytics",
    description:
      "Turning data into decisions with predictive models and uplift analysis that show who actually responds to an action.",
  },
  {
    id: 5,
    icon: HiOutlineCircleStack,
    title: "FastAPI Backends & Full-Stack AI Apps",
    description:
      "Wrapping models in clean FastAPI services and shipping them with React, Streamlit or plain web frontends.",
  },
  {
    id: 6,
    icon: HiOutlineCloud,
    title: "Containerized Deployment",
    description:
      "Packaging AI apps with Docker so they run the same locally and on platforms like Render, Railway or Cloud Run.",
  },
];
