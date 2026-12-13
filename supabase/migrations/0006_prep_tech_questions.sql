-- Adds the real "Prep — Tech" dimension (19 questions, including the
-- "Prep — Tech — Agentic" sub-set scored as the same dimension) to the
-- questions bank, and removes two questions that were live but not on the
-- client's authoritative list. See src/lib/data/questions-seed.ts for the
-- full rationale and PRD §2.2.
--
-- Idempotent: safe to run more than once. `code` has a unique constraint
-- (0001_init.sql), so inserts upsert on conflict.

delete from public.questions where code in ('AIMPC01', 'AIMPW09');

insert into public.questions (code, dimension, text, type, phase, required) values
  ('AIMPT01', 'Prep — Tech', 'I can identify parts of systems or processes where AI could improve performance, automation or user experience (anomaly detection, intelligent search, summarization).', 'likert', 'both', true),
  ('AIMPT02', 'Prep — Tech', 'I can explain the infrastructure or architecture considerations for deploying and scaling AI workloads.', 'likert', 'both', true),
  ('AIMPT03E', 'Prep — Tech', 'I can identify risks in data (bias, drift, representational gaps) that could affect AI outcomes.', 'likert', 'both', true),
  ('AIMPT04', 'Prep — Tech', 'I can engineer data pipelines or features to feed and maintain AI/ML models.', 'likert', 'both', true),
  ('AIMPT05', 'Prep — Tech', 'I can prepare or clean data that is suitable for training or fine-tuning AI/ML models.', 'likert', 'both', true),
  ('AIMPT06', 'Prep — Tech', 'I can implement or integrate AI components (LLM APIs, recommendation systems, inference services) into a software application, workflow or pipeline.', 'likert', 'both', true),
  ('AIMPT07', 'Prep — Tech', 'I can collaborate (through conversation or hands-on coding) with data science, engineering, or Machine Learning teams to design, integrate, deploy, or monitor AI models in production environments.', 'likert', 'both', true),
  ('AIMPT08', 'Prep — Tech', 'I can evaluate the performance of an AI model using metrics relevant to the business context.', 'likert', 'both', true),
  ('AIMPT09', 'Prep — Tech', 'I can identify areas of opportunity to integrate AI for coding assistance and leverage them to improve my code production efficiency.', 'likert', 'both', true),
  ('AIMPTA01', 'Prep — Tech', 'I can evaluate and communicate the strategic and business value of agentic AI systems within an organizational context', 'likert', 'both', true),
  ('AIMPTA02E', 'Prep — Tech', 'I can assess the risks, limitations, or ethical considerations in deploying autonomous agents.', 'likert', 'both', true),
  ('AIMPTA03', 'Prep — Tech', 'I can determine when agentic systems are a better fit than standalone AI tools for a given problem.', 'likert', 'both', true),
  ('AIMPTA05', 'Prep — Tech', 'I can define clear roles and responsibilities for agents within a multi-agent system.', 'likert', 'both', true),
  ('AIMPTA06', 'Prep — Tech', 'I can document an AI system with its inputs, outputs, assumptions, and oversight points.', 'likert', 'both', true),
  ('AIMPTA07', 'Prep — Tech', 'I can design a wireframe or architecture for an agentic AI system to automate a business process.', 'likert', 'both', true),
  ('AIMPTA08', 'Prep — Tech', 'I can identify where to add human intervention or fail-safes into an agentic workflow.', 'likert', 'both', true),
  ('AIMPTA09', 'Prep — Tech', 'I can create basic working agents using available agentic platforms.', 'likert', 'both', true),
  ('AIMPTA10', 'Prep — Tech', 'I can evaluate the output of agentic AI systems for quality, alignment, and intended behavior.', 'likert', 'both', true),
  ('AIMPTA13', 'Prep — Tech', 'I can outline a scaling plan for an agent that takes into consideration data, privacy, ethics, and cost.', 'likert', 'both', true)
on conflict (code) do update set
  dimension = excluded.dimension,
  text = excluded.text,
  type = excluded.type,
  phase = excluded.phase,
  required = excluded.required,
  updated_at = now();
