export const Type = {
  FRONTEND: 'Frontend',
  BACKEND: 'Backend',
  INFRA: 'Infrastructure',
  ART: 'Art',
}

export interface Skill {
  name: string
  type: string
}

export const Skills = {
  html: {
    name: 'HTML',
    type: Type.FRONTEND,
  },
  css: {
    name: 'CSS',
    type: Type.FRONTEND,
  },
  js: {
    name: 'JavaScript',
    type: Type.FRONTEND,
  },
  designPatterns: {
    name: 'Design Patterns',
    type: Type.BACKEND,
  },
  java: {
    name: 'Java (SE)',
    type: Type.BACKEND,
  },
  jee: {
    name: 'Jakarta EE (ex-JEE)',
    type: Type.BACKEND,
  },
  mysql: {
    name: 'MySQL',
    type: Type.BACKEND,
  },
  sql: {
    name: 'SQL',
    type: Type.BACKEND,
  },
  python: {
    name: 'Python',
    type: Type.BACKEND,
  },
  langchain: {
    name: 'Langchain',
    type: Type.BACKEND,
  },
  rag: {
    name: 'RAG',
    type: Type.BACKEND,
  },
  iagen: {
    name: "Intégration d'IA générative",
    type: Type.BACKEND,
  },
  vec: {
    name: 'Vectorisation de données',
    type: Type.BACKEND,
  },
  vue: {
    name: 'Vue',
    type: Type.FRONTEND,
  },
  ts: {
    name: 'TypeScript',
    type: Type.FRONTEND,
  },
  linux: {
    name: 'Linux',
    type: Type.INFRA,
  },
  shaders: {
    name: 'Shaders',
    type: Type.ART,
  },
  substance: {
    name: 'Substance Painter',
    type: Type.ART,
  },
  blender: {
    name: 'Blender',
    type: Type.ART,
  },
  angular: {
    name: 'Angular',
    type: Type.FRONTEND,
  },
  ansible: {
    name: 'Ansible',
    type: Type.INFRA,
  },
  terraform: {
    name: 'Terraform',
    type: Type.INFRA,
  },
  unity: {
    name: 'Unity',
    type: Type.ART,
  },
  csharp: {
    name: 'C#',
    type: Type.BACKEND,
  },
  rust: {
    name: 'Rust',
    type: Type.BACKEND,
  },
  fastapi: {
    name: 'FastAPI',
    type: Type.BACKEND,
  },
  duckdb: {
    name: 'DuckDB',
    type: Type.BACKEND,
  },
  mongodb: {
    name: 'MongoDB',
    type: Type.BACKEND,
  },
  springBoot: {
    name: 'Spring Boot',
    type: Type.BACKEND,
  },
  php: {
    name: 'PHP',
    type: Type.BACKEND,
  },
  c: {
    name: 'C',
    type: Type.BACKEND,
  },
  javafx: {
    name: 'JavaFX',
    type: Type.FRONTEND,
  },
  docker: {
    name: 'Docker',
    type: Type.INFRA,
  },
  gcp: {
    name: 'Google Cloud',
    type: Type.INFRA,
  },
  cicd: {
    name: 'CI/CD',
    type: Type.INFRA,
  },
  unreal: {
    name: 'Unreal Engine 5',
    type: Type.ART,
  },
  blueprints: {
    name: 'Blueprints',
    type: Type.ART,
  },
  gameDesign: {
    name: 'Game design',
    type: Type.ART,
  },
  prototyping: {
    name: 'Prototypage',
    type: Type.ART,
  },
  flutter: {
    name: 'Flutter (Dart)',
    type: Type.FRONTEND,
  },
  react: {
    name: 'React',
    type: Type.FRONTEND,
  },
  tauri: {
    name: 'Tauri',
    type: Type.FRONTEND,
  },
  kotlin: {
    name: 'Kotlin',
    type: Type.FRONTEND,
  },
  postgresql: {
    name: 'PostgreSQL',
    type: Type.BACKEND,
  },
  redis: {
    name: 'Redis',
    type: Type.BACKEND,
  },
  kafka: {
    name: 'Kafka',
    type: Type.BACKEND,
  },
  keycloak: {
    name: 'Keycloak',
    type: Type.BACKEND,
  },
  microservices: {
    name: 'Microservices',
    type: Type.BACKEND,
  },
  kubernetes: {
    name: 'Kubernetes',
    type: Type.INFRA,
  },
  aws: {
    name: 'AWS (CDK, IAM, S3)',
    type: Type.INFRA,
  },
  git: {
    name: 'Git',
    type: Type.INFRA,
  },
  transformers: {
    name: 'Transformers (Hugging Face)',
    type: Type.BACKEND,
  },
  faiss: {
    name: 'FAISS',
    type: Type.BACKEND,
  },
} satisfies Record<string, Skill>
