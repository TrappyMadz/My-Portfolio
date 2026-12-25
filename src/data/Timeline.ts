export interface TimelineEntry {
  title: string
  place?: string
  description: string
  date: string
}

export const Experiences: TimelineEntry[] = [
  {
    title: 'NotiPro, ingénieur R&D IA (CDI)',
    place: 'Pau',
    description:
      "Développement de NotiChess, application d'entraînement aux échecs utilisée par plus de 500 joueurs réguliers : module d'ouvertures en Tauri, React et TypeScript. Infrastructure AWS en code (CDK), gestion des droits IAM et encadrement d'un alternant.",
    date: "Octobre 2026 - aujourd'hui",
  },
  {
    title: 'NotiPro, stage ingénieur logiciel',
    place: 'Pau',
    description:
      "Conception des notifications interactives de NotiCours, application Flutter de micro-learning : réviser une carte directement depuis la notification (Kotlin natif, Firebase). Back-end Rust, cache Redis et audit de performance.",
    date: 'Avril - Octobre 2026',
  },
  {
    title: 'Compétition IA4Industries',
    place: 'Bordeaux',
    description:
      "Conception d'un chatbot de support client. Défi technique majeur : structurer la documentation pour permettre à l'IA de lire et d'interpréter des arbres de décision complexes.",
    date: 'Janvier 2026 (1 semaine)',
  },
  {
    title: 'Haute École de la Province de Liège (HEPL)',
    place: 'Belgique',
    description:
      "Semestre d'échange international à la HEPL (Liège) au sein du cursus Ingénierie du Jeu Vidéo, spécialisé dans la conception technique et artistique d'environnements interactifs.",
    date: 'Février - Juin 2025',
  },
  {
    title: 'Meanings for you',
    place: 'Pau',
    description:
      "Refonte du frontend d'une application de management. Harmonisation du design avec celui d'autres applications de l'entreprise.",
    date: 'Juillet - Août 2024',
  },
]

export const Formations: TimelineEntry[] = [
  {
    title: "CY Tech, diplôme d'ingénieur (spécialisation Cloud Computing)",
    place: 'Pau',
    description:
      "Conception et déploiement d'architectures distribuées : virtualisation, DevOps (Docker, Terraform, Ansible, CI/CD) et cloud (AWS, GCP).",
    date: 'Septembre 2023 - Septembre 2026',
  },
  {
    title: 'Clever Cloud, Cloud Concepts 101 - Deployments Essentials Badge',
    description:
      'Certification validant la maîtrise des fondamentaux du PaaS : automatisation des déploiements via Git, scalabilité horizontale et gestion de la haute disponibilité en production.',
    date: 'Mars 2026',
  },
  {
    title: 'TOEIC Listening & Reading, niveau C1 (960/990)',
    description:
      "Score attestant d'une maîtrise avancée de l'anglais professionnel. Capacité démontrée à comprendre des sujets complexes et à interagir avec fluidité dans des environnements internationaux et multiculturels.",
    date: 'Décembre 2024',
  },
  {
    title: 'Lycée Étienne-Mimard, classe préparatoire TSI',
    place: 'Saint-Étienne',
    description:
      "Classe préparatoire aux grandes écoles, filière Technologie et sciences industrielles : mathématiques, physique, informatique et sciences de l'ingénieur.",
    date: '2021 - 2023',
  },
]
