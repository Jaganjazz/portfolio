import { projects } from "@/data/projects";
import CaseStudyTemplate from "@/components/projects/CaseStudyTemplate";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Agent Automation: Intelligent Workflow Automation — Jagan S",
  description:
    "Built an AI-powered workflow automation agent using n8n, Groq LLM, and Google Calendar API for natural language scheduling.",
};

export default function AiAgentAutomationPage() {
  const project = projects.find((p) => p.id === "ai-agent-automation");
  if (!project) return notFound();

  return <CaseStudyTemplate project={project} />;
}
