export type Job = {
  role: string
  org: string
  location: string
  period: string
  current?: boolean
  points: string[]
}

// Wrap a figure in **double asterisks** to render it emphasised.
export const jobs: Job[] = [
  {
    role: 'Full Stack web & GenAI Developer',
    org: 'Deloitte USI',
    location: 'Gurgaon, India',
    period: 'Mar 2025 — Present',
    current: true,
    points: [
      'Delivered multiple agentic AI solutions for research, legal, sales and platform teams on Strands Agents, Bedrock AgentCore, ECS, ECR and ALB.',
      'Architected an agentic research platform with custom MCP servers over PubMed and ClinicalTrials.gov, serving **80+ clinical researchers** at **99% uptime**, **2,000+ daily queries** and **95% accuracy**.',
      'Built LangChain/LangGraph orchestration with RAG retrieval, MCP tool routing, query classification, task decomposition, multi-step reasoning and safety guardrails for production medical AI.',
      'Built distributed real-time notifications at **99% delivery reliability**, and async FastAPI/SQLAlchemy APIs processing **5,000+ documents daily** at 2–4s latency.',
      'Designed and shipped a full-stack social networking module, including backend and real-time interaction flows.',
    ],
  },
  {
    role: 'Sr. Software Developer',
    org: 'Accenture',
    location: 'Bangalore, India',
    period: 'Mar 2022 — Feb 2025',
    points: [
      'Promoted to Sr. Software Developer; led end-to-end design of **6+ enterprise features** across Digital Showcase, Farm of the Future and SAM Chatbot, impacting **10,000+ users**.',
      'Architected **100+ reusable React.js components** for 4 product teams, setting library standards and speeding delivery.',
      'Remediated **150+ security vulnerabilities** across Azure infrastructure, strengthening reliability and compliance.',
      'Mentored 3 junior developers and conducted 50+ code reviews; translated 60+ business requirements into specs at **95%+ on-time delivery**.',
      'Built full-stack features for AMBG Showcase and Azure Data Manager for Agriculture (ADMA) with React.js, Node.js and Azure, delivering 7+ enterprise solutions.',
    ],
  },
  {
    role: 'Full Stack Web Developer',
    org: 'Ellipsonic',
    location: 'Bangalore, India',
    period: 'Jun 2021 — Dec 2021',
    points: [
      'Built a Template Generator automating bulk certificates and emails, cutting manual time by **90%** and ending entry errors.',
      'Developed the Smart Team HR platform, automating **90%** of personnel workflows: onboarding, time tracking and reviews.',
      'Engineered 40+ reusable React components and REST APIs supporting 4 enterprise applications.',
    ],
  },
]
