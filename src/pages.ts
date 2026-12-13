export interface SitePage {
  to: string;
  // Short name for the ball on the home page
  tag: string;
  title: string;
  desc: string;
}

export const portfolioPage: SitePage = {
  to: "/portfolio",
  tag: "portfolio",
  title: "Portfolio",
  desc: "My skills, projects, and journey.",
};

// Everything I've built that lives on this site
export const experiments: SitePage[] = [
  { to: "/sortingAlg", tag: "sorting", title: "Sorting Visualizer", desc: "Bubble, insertion, quick & bogo sort." },
  { to: "/pathfinding", tag: "pathfinding", title: "Pathfinding Visualizer", desc: "BFS finds the shortest path." },
  { to: "/ProceduralContentGenerator", tag: "noise", title: "Perlin Noise Generator", desc: "Generate procedural terrain maps." },
  { to: "/TimeManager", tag: "tasks", title: "Task Manager", desc: "A drag-and-drop kanban board." },
  { to: "/blog", tag: "blog", title: "Blog", desc: "Thoughts and articles on tech and dev." },
  { to: "/hangman", tag: "hangman", title: "Hangman", desc: "The classic word-guessing game." },
  { to: "/SpaceShipGame", tag: "spaceship", title: "Spaceship Game", desc: "A strategy spaceship builder." },
  { to: "/Towerdefence", tag: "tower defense", title: "Tower Defense", desc: "Defend against waves of enemies." },
];
