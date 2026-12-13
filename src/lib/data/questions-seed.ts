import type { Question } from "@/lib/types";

// The client's real AIM Readiness assessment questions (Trust / Willingness /
// Prep — Foundations / Prep — Workflow / Prep — Tech dimensions), transcribed
// from prototype/App.jsx's AIM_QUESTIONS_SEED — not placeholder content.
// Prep — Tech added 2026-12-13, from the client's authoritative question
// list (surfaced via the user-testing-machine project's QA pass, which
// flagged — without code access — that the live assessment's "overall"
// score didn't behave as a clean average; see PRD §2.2). The list also
// includes "Prep — Tech — Agentic" (agent-building/oversight skill,
// AIMPTA* codes) — scored as part of this same Prep — Tech dimension, not
// split into a separate one, by explicit decision. Two questions that were
// live before this pass (AIMPC01, AIMPW09) are not on the client's
// authoritative list and were removed.
export const QUESTIONS_SEED: Question[] = [
  { id: "q1", code: "AIMT01", dimension: "Trust", text: "I believe that AI can enhance productivity and decision-making in my professional role.", type: "likert", phase: "both", required: true },
  { id: "q2", code: "AIMT02", dimension: "Trust", text: "AI-driven outputs can meet or exceed the quality standards expected in my organization.", type: "likert", phase: "both", required: true },
  { id: "q3", code: "AIMT03", dimension: "Trust", text: "I trust AI to provide factual and accurate information.", type: "likert", phase: "both", required: true },
  { id: "q4", code: "AIMT04", dimension: "Trust", text: "I believe that AI systems can make decisions and provide written information that is impartial, without bias, towards any group.", type: "likert", phase: "both", required: true },
  { id: "q5", code: "AIMT05", dimension: "Trust", text: "I trust that AI technologies can be designed to consistently perform as intended with minimal errors.", type: "likert", phase: "both", required: true },
  { id: "q6", code: "AIMT06", dimension: "Trust", text: "I believe AI is, or can be designed to, consider diverse perspectives and needs in its decision-making or written information.", type: "likert", phase: "both", required: true },
  { id: "q7", code: "AIMT07", dimension: "Trust", text: "I trust that AI systems are, or can be designed to be, secure and protect sensitive information.", type: "likert", phase: "both", required: true },
  { id: "q8", code: "AIMT08", dimension: "Trust", text: "I believe that AI systems are, or may be designed to be, forthcoming with the sources of information they are using.", type: "likert", phase: "both", required: true },
  { id: "q9", code: "AIMT09", dimension: "Trust", text: "I believe it is possible to create accountability measures around AI systems.", type: "likert", phase: "both", required: true },
  { id: "q10", code: "AIMW01", dimension: "Willingness", text: "I actively seek, consider, or envision ways to integrate AI into my work.", type: "likert", phase: "both", required: true },
  { id: "q11", code: "AIMW02", dimension: "Willingness", text: "If an AI tool was made available to me by my employer, I would try to use it immediately.", type: "likert", phase: "both", required: true },
  { id: "q12", code: "AIMW03", dimension: "Willingness", text: "Seeing and hearing about others using AI around me, including at my place of employment, increases my willingness to try it.", type: "likert", phase: "both", required: true },
  { id: "q13", code: "AIMW04", dimension: "Willingness", text: "I believe the skills required to use AI are, or will soon be, critical for my career growth, performance, or stability.", type: "likert", phase: "both", required: true },
  { id: "q14", code: "AIMW05", dimension: "Willingness", text: "I would only use AI in my profession if there was an expectation from my employer.", type: "likert", phase: "both", required: true },
  { id: "q15", code: "AIMW06", dimension: "Willingness", text: "Actively using or progressing AI adoption within my organization will lead to efficiencies within my organization.", type: "likert", phase: "both", required: true },
  { id: "q16", code: "AIMPF01", dimension: "Prep — Foundations", text: "I can describe the capabilities of AI technologies today and how they can augment or replace the tasks or work that a human would otherwise perform.", type: "likert", phase: "both", required: true },
  { id: "q17", code: "AIMPF02", dimension: "Prep — Foundations", text: "I can identify valuable tasks or use cases for AI assistance within my day-to-day workflow.", type: "likert", phase: "both", required: true },
  { id: "q18", code: "AIMPF03", dimension: "Prep — Foundations", text: "I can select the best AI tool or model for a particular task when multiple tools or versions are available.", type: "likert", phase: "both", required: true },
  { id: "q19", code: "AIMPF04", dimension: "Prep — Foundations", text: "I can effectively write and chain multi-step, structured prompts to achieve complex, layered outputs thus meeting my personal and professional standards for use.", type: "likert", phase: "both", required: true },
  { id: "q20", code: "AIMPF05", dimension: "Prep — Foundations", text: "I can provide an AI system or tool with the appropriate context to understand my needs comprehensively and therefore generate acceptable outputs earlier.", type: "likert", phase: "both", required: true },
  { id: "q21", code: "AIMPF06", dimension: "Prep — Foundations", text: "I can evaluate AI-generated outputs for accuracy and trustworthiness before applying within my work.", type: "likert", phase: "both", required: true },
  { id: "q22", code: "AIMPF07E", dimension: "Prep — Foundations", text: "I can protect personal, employer, and client confidentiality of my information when using AI.", type: "likert", phase: "both", required: true },
  { id: "q23", code: "AIMPF08E", dimension: "Prep — Foundations", text: "I can detect bias within an AI output before applying this in a personal or professional setting.", type: "likert", phase: "both", required: true },
  { id: "q24", code: "AIMPF09", dimension: "Prep — Foundations", text: "I can maintain the intellectual property of others when using AI in a personal or professional setting.", type: "likert", phase: "both", required: true },
  { id: "q25", code: "AIMPF10", dimension: "Prep — Foundations", text: "I can use AI to generate original content (such as code, images, presentations) that achieves my personal or professional standards.", type: "likert", phase: "both", required: true },
  { id: "q26", code: "AIMPF11", dimension: "Prep — Foundations", text: "I can use AI to reduce the time I spend on routine or administrative tasks.", type: "likert", phase: "both", required: true },
  { id: "q27", code: "AIMPF12", dimension: "Prep — Foundations", text: "I can use AI to improve the quality of my work by providing feedback or review.", type: "likert", phase: "both", required: true },
  { id: "q28", code: "AIMPF13", dimension: "Prep — Foundations", text: "I can explain the capabilities of GenAI and how this technology compares to other forms of AI and or Machine Learning.", type: "likert", phase: "both", required: true },
  { id: "q29", code: "AIMPW01", dimension: "Prep — Workflow", text: "I can use AI to complete a singular task that I would have typically completed myself.", type: "likert", phase: "both", required: true },
  { id: "q30", code: "AIMPW02", dimension: "Prep — Workflow", text: "I can design AI workflows to perform several, interconnected tasks, meeting my personal or professional standards.", type: "likert", phase: "both", required: true },
  { id: "q31", code: "AIMPW03", dimension: "Prep — Workflow", text: "I can break down a complex task into smaller steps that AI can assist with.", type: "likert", phase: "both", required: true },
  { id: "q32", code: "AIMPW05", dimension: "Prep — Workflow", text: "I can chain the output from one AI tool as the input to another AI tool without losing context, intent, or meaning.", type: "likert", phase: "both", required: true },
  { id: "q33", code: "AIMPW06", dimension: "Prep — Workflow", text: "I can use AI to synthesize insights from multiple sources or data inputs, and it meets my personal or professional standards.", type: "likert", phase: "both", required: true },
  { id: "q34", code: "AIMPW07", dimension: "Prep — Workflow", text: "I can integrate AI tools into my existing systems or platforms with efficiency.", type: "likert", phase: "both", required: true },
  { id: "q35", code: "AIMPW08E", dimension: "Prep — Workflow", text: "I can proactively identify failure points or risks when integrating AI across multiple steps.", type: "likert", phase: "both", required: true },
  { id: "q36", code: "AIMPT01", dimension: "Prep — Tech", text: "I can identify parts of systems or processes where AI could improve performance, automation or user experience (anomaly detection, intelligent search, summarization).", type: "likert", phase: "both", required: true },
  { id: "q37", code: "AIMPT02", dimension: "Prep — Tech", text: "I can explain the infrastructure or architecture considerations for deploying and scaling AI workloads.", type: "likert", phase: "both", required: true },
  { id: "q38", code: "AIMPT03E", dimension: "Prep — Tech", text: "I can identify risks in data (bias, drift, representational gaps) that could affect AI outcomes.", type: "likert", phase: "both", required: true },
  { id: "q39", code: "AIMPT04", dimension: "Prep — Tech", text: "I can engineer data pipelines or features to feed and maintain AI/ML models.", type: "likert", phase: "both", required: true },
  { id: "q40", code: "AIMPT05", dimension: "Prep — Tech", text: "I can prepare or clean data that is suitable for training or fine-tuning AI/ML models.", type: "likert", phase: "both", required: true },
  { id: "q41", code: "AIMPT06", dimension: "Prep — Tech", text: "I can implement or integrate AI components (LLM APIs, recommendation systems, inference services) into a software application, workflow or pipeline.", type: "likert", phase: "both", required: true },
  { id: "q42", code: "AIMPT07", dimension: "Prep — Tech", text: "I can collaborate (through conversation or hands-on coding) with data science, engineering, or Machine Learning teams to design, integrate, deploy, or monitor AI models in production environments.", type: "likert", phase: "both", required: true },
  { id: "q43", code: "AIMPT08", dimension: "Prep — Tech", text: "I can evaluate the performance of an AI model using metrics relevant to the business context.", type: "likert", phase: "both", required: true },
  { id: "q44", code: "AIMPT09", dimension: "Prep — Tech", text: "I can identify areas of opportunity to integrate AI for coding assistance and leverage them to improve my code production efficiency.", type: "likert", phase: "both", required: true },
  { id: "q45", code: "AIMPTA01", dimension: "Prep — Tech", text: "I can evaluate and communicate the strategic and business value of agentic AI systems within an organizational context", type: "likert", phase: "both", required: true },
  { id: "q46", code: "AIMPTA02E", dimension: "Prep — Tech", text: "I can assess the risks, limitations, or ethical considerations in deploying autonomous agents.", type: "likert", phase: "both", required: true },
  { id: "q47", code: "AIMPTA03", dimension: "Prep — Tech", text: "I can determine when agentic systems are a better fit than standalone AI tools for a given problem.", type: "likert", phase: "both", required: true },
  { id: "q48", code: "AIMPTA05", dimension: "Prep — Tech", text: "I can define clear roles and responsibilities for agents within a multi-agent system.", type: "likert", phase: "both", required: true },
  { id: "q49", code: "AIMPTA06", dimension: "Prep — Tech", text: "I can document an AI system with its inputs, outputs, assumptions, and oversight points.", type: "likert", phase: "both", required: true },
  { id: "q50", code: "AIMPTA07", dimension: "Prep — Tech", text: "I can design a wireframe or architecture for an agentic AI system to automate a business process.", type: "likert", phase: "both", required: true },
  { id: "q51", code: "AIMPTA08", dimension: "Prep — Tech", text: "I can identify where to add human intervention or fail-safes into an agentic workflow.", type: "likert", phase: "both", required: true },
  { id: "q52", code: "AIMPTA09", dimension: "Prep — Tech", text: "I can create basic working agents using available agentic platforms.", type: "likert", phase: "both", required: true },
  { id: "q53", code: "AIMPTA10", dimension: "Prep — Tech", text: "I can evaluate the output of agentic AI systems for quality, alignment, and intended behavior.", type: "likert", phase: "both", required: true },
  { id: "q54", code: "AIMPTA13", dimension: "Prep — Tech", text: "I can outline a scaling plan for an agent that takes into consideration data, privacy, ethics, and cost.", type: "likert", phase: "both", required: true },
];
