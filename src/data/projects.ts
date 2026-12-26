export type Project = {
  title: string
  tag: string
  description: string
  tech: string[]
  size?: 'wide'
}

// **bold** marks a headline outcome.
export const projects: Project[] = [
  {
    title: 'Enterprise AI Platform',
    tag: 'Agent Harness & Application Enablement',
    description:
      "Co-built a platform where multiple teams onboard, develop and deploy compliance-ready agentic AI applications. Its SDK provides a reusable agent harness, so teams don't build these from scratch.",
    tech: ['Session management', 'Agent creation', 'Guardrails', 'Evals', 'Observability'],
  },
  {
    title: 'Procurement Assistant',
    tag: 'Legal Contract Intelligence',
    description:
      'Cuts master vs. vendor agreement comparison from **hours to minutes**. Deterministic clause pairing combined with agent-based analysis consistently catches **100% of differences**, with a chat agent to dig deeper.',
    tech: ['Clause pairing', 'Agent analysis', 'Chat agent'],
  },
  {
    title: 'Sales Concierge',
    tag: 'Conversational Agent for Salesforce',
    description:
      'An MCP server for CRUD on Salesforce activities, opportunities and sales signals replaces slow manual updates with **near-instant bulk actions**. A chat agent calls the tools and renders records through UI tools.',
    tech: ['MCP server', 'Salesforce', 'UI tools'],
  },
  {
    title: 'Mapii',
    tag: 'Healthcare & Life Sciences · Agentic Medical Research',
    description:
      'End-to-end agentic architecture for clinical research: MCP servers, LangGraph multi-agents and RAG. Pipelines normalize PubMed, ClinicalTrials.gov, Cortellis and Consensus publications at **150+ trials/day**, with vector indexing for biomedical Q&A.',
    tech: ['LangGraph', 'MCP', 'RAG', 'Vector search'],
  },
  {
    title: 'Policy Intelligence Engine',
    tag: 'Healthcare & Life Sciences · Insurance Automation',
    description:
      'Automated compliance checks cut manual review effort by **70%+**, validating **800+ claims monthly** against policy rules, with OCR pipelines feeding structured claim data into GenAI reasoning workflows.',
    tech: ['OCR', 'GenAI reasoning', 'Compliance'],
  },
  {
    title: 'AMBG Showcase & Farm of the Future',
    tag: 'Accenture · React / Node / Azure',
    description:
      'A showcase platform for **10,000+ stakeholders** to explore projects, solutions and events and book demos, and an application unifying satellite imagery and IoT sensor data for **1,500+ farmers** and FMCG clients.',
    tech: ['React.js', 'Node.js', 'Azure', 'IoT'],
  },
  {
    title: 'Real-time Indian Sign Language to Speech',
    tag: 'Personal project · Computer vision',
    description:
      'A computer vision app converting Indian Sign Language gestures into real-time speech for the hearing-impaired.',
    tech: ['Computer vision'],
    size: 'wide',
  },
]
