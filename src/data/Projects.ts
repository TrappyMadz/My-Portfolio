import { Skills, type Skill } from './Skills'

export const MAIN_SKILLS_COUNT = 2

export interface Project {
  name: string
  summary: string
  skills: Skill[]
  image?: string
  code?: string
  demo?: string
  featured?: boolean
}

const previews = import.meta.env.BASE_URL + 'projectsPreviews/'

export const Projects: Project[] = [
  {
    name: 'NotiChess',
    image: previews + 'notichess/0.png',
    summary:
      "App d'échecs de NotiPro, en ligne et en développement. Ma part, sur PC : ouvertures, bases, analyse, tournois, synchro cloud.",
    skills: [Skills.tauri, Skills.react, Skills.ts, Skills.rust, Skills.aws],
    demo: 'https://notichess.com/fr/',
    featured: true,
  },
  {
    name: 'NotiCours',
    image: previews + 'noticours/0.png',
    summary:
      'App de micro-learning reprise en stage chez NotiPro (2026), front et back : révision par notification, cartes, performances, console admin.',
    skills: [
      Skills.flutter,
      Skills.kotlin,
      Skills.rust,
      Skills.redis,
      Skills.postgresql,
      Skills.docker,
      Skills.aws,
    ],
    featured: true,
  },
  {
    name: 'RAG Multimodal',
    image: previews + 'rag_question_llm/0.png',
    summary:
      "Hackathon IA4Industries 2026 : un VLM local lit les arbres de diagnostic d'un PDF, puis un RAG guide l'utilisateur pas à pas.",
    skills: [
      Skills.rag,
      Skills.python,
      Skills.langchain,
      Skills.faiss,
      Skills.transformers,
      Skills.vec,
      Skills.iagen,
    ],
    featured: true,
  },
  {
    name: "Freddy's Organizer",
    image: previews + 'RestaurantManagementWebApp/0.png',
    summary:
      "Gestionnaire de pizzerias thématiques en JEE : CRUD, inventaire d'animatroniques et suivi des tâches du jour.",
    skills: [
      Skills.springBoot,
      Skills.mysql,
      Skills.jee,
      Skills.java,
      Skills.designPatterns,
      Skills.html,
      Skills.css,
    ],
    code: 'https://github.com/TrappyMadz/RestaurantManagementWebApp',
  },
  {
    name: "Jeu d'échecs en réseau",
    image: previews + 'rust-chess/0.png',
    summary:
      'Échecs à deux en réseau : serveur TCP asynchrone (Tokio) qui valide les coups, échanges en JSON, interface terminal.',
    skills: [Skills.rust],
    code: 'https://github.com/TrappyMadz/rust_chess_game',
  },
  {
    name: 'Kosmio',
    image: previews + 'kosmio/0.png',
    summary:
      "Projet de fin d'études : un PDF scientifique devient une fiche JSON via un RAG. Ma partie : API FastAPI, Docker, CI/CD et PostgreSQL.",
    skills: [Skills.fastapi, Skills.postgresql, Skills.python, Skills.docker, Skills.cicd],
    code: 'https://github.com/TrappyMadz/ProjetKosmioBack',
  },
  {
    name: 'PokemonDrafter',
    image: previews + 'pokemon-drafter/0.png',
    summary:
      "Duels Pokémon à quatre : j'ai conçu l'architecture microservices, qui isole les équipes Rouge et Bleue, et une partie du front Angular.",
    skills: [
      Skills.microservices,
      Skills.angular,
      Skills.springBoot,
      Skills.kafka,
      Skills.ts,
      Skills.java,
      Skills.redis,
      Skills.keycloak,
      Skills.docker,
      Skills.kubernetes,
    ],
    code: 'https://github.com/SEMGOODD/PokemonDrafter',
  },
  {
    name: 'Municipales 2026',
    image: previews + 'municipales/0.png',
    summary:
      'Cours de Big Data : les résultats des municipales 2026 en Parquet sur S3, interrogés avec DuckDB et servis par une API FastAPI.',
    skills: [Skills.duckdb, Skills.fastapi, Skills.python, Skills.sql],
    code: 'https://github.com/TrappyMadz/bigdata-using-duckdb',
  },
  {
    name: 'Pokédex sur Google Cloud',
    image: previews + 'pokedex/0.png',
    summary:
      'Encyclopédie des 151 premiers Pokémon, déployée sur Google Cloud par une chaîne CI/CD, en équipe de trois. Ma partie : le front React.',
    skills: [Skills.react, Skills.js, Skills.css],
    code: 'https://github.com/TrappyMadz/CloudInfrastructure_FernandesLucas_OrsolleEthan_CharrierSimon',
  },
  {
    name: 'Déploiement Ansible et Terraform',
    image: previews + 'Ansible_Terraform_Deployment_Test/0.png',
    summary:
      'Terraform crée les VM sur Proxmox, puis Ansible installe une app Python et sa base PostgreSQL. Secrets chiffrés avec Ansible Vault.',
    skills: [Skills.terraform, Skills.ansible, Skills.linux, Skills.postgresql],
    code: 'https://github.com/TrappyMadz/Ansible_Terraform_Deployment_Test',
  },
  {
    name: "Déploiement continu d'un site Angular",
    image: previews + 'angular-deployment/0.png',
    summary:
      'Projet pour apprendre GitHub Actions : chaque pull request est vérifiée (ESLint, build), chaque fusion publie le site sur GitHub Pages.',
    skills: [Skills.cicd, Skills.git, Skills.angular],
    code: 'https://github.com/TrappyMadz/MadzAngularWebsiteDeploymentTest',
  },
  {
    name: 'Doodlemon',
    image: previews + 'Vue-Card-Collection-Game/0.png',
    summary:
      'Jeu de cartes à collectionner en Vue.js : boosters tirés selon la rareté, brillance en CSS, illustrations en partie de ma main.',
    skills: [Skills.vue, Skills.ts, Skills.css],
    code: 'https://github.com/TrappyMadz/Vue-Card-Collection-Game',
    demo: 'https://trappymadz.github.io/Vue-Card-Collection-Game/',
  },
  {
    name: 'Angular website with Chuck Norris quotes',
    image: previews + 'AngularChuckNorris/0.png',
    summary:
      "Petit projet pour apprendre Angular : blagues Chuck Norris tirées d'une API REST, au hasard ou par mot-clé, avec un store Elf.",
    skills: [Skills.angular, Skills.ts, Skills.css],
    code: 'https://github.com/TrappyMadz/AngularChuckNorris',
    demo: 'https://trappymadz.github.io/AngularChuckNorris/',
  },
  {
    name: 'DBD Manager',
    summary:
      'En cours : un site pour créer et partager ses builds Dead by Daylight, qui préviendra quand une compétence a changé depuis.',
    skills: [
      Skills.fastapi,
      Skills.vue,
      Skills.python,
      Skills.postgresql,
      Skills.ts,
      Skills.docker,
    ],
    code: 'https://github.com/TrappyMadz/dbdmanager',
  },
  {
    name: 'Site de rencontre',
    image: previews + 'dating/0.png',
    summary:
      "Premier projet web de l'école (2024), à quatre : un site de rencontre pour les voitures de Cars, en PHP. Ma partie : l'admin et Git.",
    skills: [Skills.php, Skills.mysql, Skills.git],
    code: 'https://github.com/TrappyMadz/DatingWebSite',
  },
  {
    name: 'Morphing de visages',
    image: previews + 'morphing/0.png',
    summary:
      "Projet de première année en groupe : une app Java qui anime le morphing entre deux visages. Mon rôle : l'interface JavaFX.",
    skills: [Skills.javafx, Skills.java],
    code: 'https://github.com/Erra570/ProjetMorphing',
  },
  {
    name: 'Blackjack en C',
    image: previews + 'blackjack/0.png',
    summary:
      'Blackjack complet en C dans le terminal : paquet, mises, croupier et multijoueur local. Code en modules, Makefile et Doxygen.',
    skills: [Skills.c],
    code: 'https://github.com/TrappyMadz/C-blackJackGame',
  },
  {
    name: 'Lecteur de musique',
    image: previews + 'music-player/0.png',
    summary:
      'Petit lecteur audio en JavaFX : lecture, pause, retour au début et volume, pour découvrir les modules multimédias de Java.',
    skills: [Skills.javafx, Skills.java],
    code: 'https://github.com/TrappyMadz/MusicPlayer',
  },
  {
    name: 'Be careful man !',
    image: previews + 'Be-careful-man-/0.png',
    summary:
      "Game Jam : enchaîner 5 mini-jeux aléatoires à la souris en moins de 30 secondes. J'ai fait toute la programmation.",
    skills: [Skills.unity, Skills.csharp, Skills.gameDesign, Skills.prototyping],
    code: 'https://github.com/TrappyMadz/Be-careful-man-',
    demo: 'https://trappymadz.itch.io/be-careful',
  },
  {
    name: 'Pocket Racer',
    image: previews + 'pocket-racer/0.png',
    summary:
      "Course de voitures miniatures dans une chambre d'enfant (HEPL, 2025) : modes collecte et chrono, éclairage et matériaux.",
    skills: [Skills.unreal, Skills.blueprints, Skills.gameDesign],
    demo: 'https://trappymadz.itch.io/pocket-racer',
  },
  {
    name: 'One Sword',
    image: previews + 'one-sword/0.png',
    summary:
      "Prototype de cours de game design : une seule mécanique, l'épée lancée, qui sert d'interrupteur à distance, d'arme et de plateforme.",
    skills: [Skills.gameDesign, Skills.unity, Skills.csharp, Skills.prototyping],
    demo: 'https://trappymadz.itch.io/design-one-sword',
  },
  {
    name: 'Kalm Birbs',
    image: previews + 'kalm-birbs/0.png',
    summary:
      'Puzzle physique à la Angry Birds pour un cours de maths et physique appliquées : forces et gravité codées à la main.',
    skills: [Skills.unity, Skills.csharp, Skills.gameDesign],
    demo: 'https://trappymadz.itch.io/kalm-birbs',
  },
  {
    name: 'Fish Defender',
    image: previews + 'fish-defender/0.png',
    summary:
      'Arcade pour un cours de maths et physique appliquées : des tirs qui rebondissent sur les bords, rebonds calculés à la main.',
    skills: [Skills.unity, Skills.csharp, Skills.gameDesign],
    demo: 'https://trappymadz.itch.io/fish-defender',
  },
  {
    name: 'Pokémon Tamagotchi',
    image: previews + 'pokemon-tamagotchi/0.png',
    summary:
      'Tamagotchi Évoli pour apprendre Unity en 2D : trois jauges qui baissent avec le temps, et une action animée pour chacune.',
    skills: [Skills.unity, Skills.csharp],
    code: 'https://github.com/TrappyMadz/PokemonTamagotchi',
  },
  {
    name: 'Shaders sous Unreal',
    image: previews + 'shaders/0.png',
    summary:
      'Cours de shaders (HEPL, 2025) : cinq matériaux paramétrables, dont une eau stylisée, une neige à creuser et un intérieur en cubemap.',
    skills: [Skills.shaders, Skills.unreal],
    demo: 'https://www.artstation.com/trappymadz',
  },
  {
    name: 'Diorama stylisé',
    image: previews + 'diorama/0.png',
    summary:
      "Cours de 3D (HEPL, 2025) : un portail de sanctuaire d'après une référence, de la sculpture jusqu'au texturing.",
    skills: [Skills.blender, Skills.substance],
    demo: 'https://www.artstation.com/artwork/5Wqmo1',
  },
]
