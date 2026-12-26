import type { IconType } from 'react-icons'
import { FaAws } from 'react-icons/fa'
import { VscAzure } from 'react-icons/vsc'
import {
  SiClaude, SiCss, SiDocker, SiExpress, SiFastapi, SiGit, SiGithub, SiGraphql, SiHtml5,
  SiJavascript, SiJsonwebtokens, SiLangchain, SiLanggraph, SiModelcontextprotocol, SiMongodb,
  SiMysql, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiRedux, SiSass, SiSqlalchemy, SiSwagger,
  SiTailwindcss, SiTypescript,
} from 'react-icons/si'

export type IconSkill = { name: string; Icon: IconType }
export type SkillGroup = {
  title: string
  /** Well-known technologies, shown as logos. */
  icons: IconSkill[]
  /** Everything without a recognisable logo, shown as text. */
  text: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Agentic AI & GenAI',
    icons: [
      { name: 'LangChain', Icon: SiLangchain },
      { name: 'LangGraph', Icon: SiLanggraph },
      { name: 'MCP', Icon: SiModelcontextprotocol },
    ],
    text: [
      'Strands Agents', 'Agent Orchestration', 'Agent Harness Engineering', 'Multi-Agent Systems',
      'Tool Calling', 'RAG', 'Guardrails', 'Agent Evaluations', 'Observability',
    ],
  },
  {
    title: 'Backend & Languages',
    icons: [
      { name: 'Python', Icon: SiPython },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'FastAPI', Icon: SiFastapi },
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'Express.js', Icon: SiExpress },
      { name: 'GraphQL', Icon: SiGraphql },
      { name: 'SQLAlchemy', Icon: SiSqlalchemy },
      { name: 'JWT', Icon: SiJsonwebtokens },
      { name: 'Swagger', Icon: SiSwagger },
    ],
    text: ['FastMCP', 'aiohttp', 'REST APIs'],
  },
  {
    title: 'Frontend',
    icons: [
      { name: 'React.js', Icon: SiReact },
      { name: 'Redux', Icon: SiRedux },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'HTML5', Icon: SiHtml5 },
      { name: 'CSS3', Icon: SiCss },
      { name: 'SCSS', Icon: SiSass },
    ],
    text: [],
  },
  {
    title: 'Cloud, Data & DevOps',
    icons: [
      { name: 'AWS', Icon: FaAws },
      { name: 'Azure', Icon: VscAzure },
      { name: 'Docker', Icon: SiDocker },
      { name: 'Git', Icon: SiGit },
      { name: 'GitHub', Icon: SiGithub },
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'MongoDB', Icon: SiMongodb },
      { name: 'MySQL', Icon: SiMysql },
    ],
    text: ['AWS Bedrock AgentCore', 'ECS', 'ECR', 'ALB', 'CI/CD', 'Pinecone / Chroma'],
  },
  {
    title: 'Practices & AI tools',
    icons: [{ name: 'Claude Code', Icon: SiClaude }],
    text: ['OpenAI Codex', 'Agile', 'Scrum', 'TDD', 'Microservices'],
  },
]
