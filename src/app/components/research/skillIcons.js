import {
  SiPython, SiTypescript, SiJavascript, SiCplusplus, SiSharp, SiOpenjdk,
  SiTensorflow, SiKeras, SiPytorch, SiOpencv, SiNumpy, SiPandas, SiScikitlearn,
  SiHuggingface, SiNextdotjs, SiReact, SiNodedotjs, SiExpress, SiElectron,
  SiFastapi, SiRedux, SiTailwindcss, SiSocketdotio, SiPostgresql, SiMysql,
  SiMongodb, SiPrisma, SiGit, SiDocker, SiGithubactions, SiJupyter, SiGooglecolab,
  SiRedis, SiApachekafka,
} from "react-icons/si";

// name -> { Icon, color } ; `mono` marks brands whose logo is black, so they
// follow the text colour instead and stay visible in dark mode.
export const skillIcons = {
  Python: { Icon: SiPython, color: "#3776AB" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  JavaScript: { Icon: SiJavascript, color: "#D9B600" },
  "C++": { Icon: SiCplusplus, color: "#00599C" },
  "C#": { Icon: SiSharp, color: "#68217A" },
  Java: { Icon: SiOpenjdk, color: "#E76F00" },

  "TensorFlow/Keras": { Icon: SiTensorflow, color: "#FF6F00" },
  TensorFlow: { Icon: SiTensorflow, color: "#FF6F00" },
  Keras: { Icon: SiKeras, color: "#D00000" },
  PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
  OpenCV: { Icon: SiOpencv, color: "#5C3EE8" },
  NumPy: { Icon: SiNumpy, color: "#4D77CF" },
  Pandas: { Icon: SiPandas, mono: true },
  "scikit-learn": { Icon: SiScikitlearn, color: "#F7931E" },
  "Hugging Face": { Icon: SiHuggingface, color: "#FFAE00" },

  "Next.js": { Icon: SiNextdotjs, mono: true },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  Express: { Icon: SiExpress, mono: true },
  "Electron.js": { Icon: SiElectron, color: "#47848F" },
  FastAPI: { Icon: SiFastapi, color: "#009688" },
  WebSockets: { Icon: SiSocketdotio, mono: true },
  "Redux Toolkit": { Icon: SiRedux, color: "#764ABC" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },

  Redis: { Icon: SiRedis, color: "#FF4438" },
  Kafka: { Icon: SiApachekafka, mono: true },

  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Prisma: { Icon: SiPrisma, mono: true },
  Git: { Icon: SiGit, color: "#F05032" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  "CI/CD (GitHub Actions)": { Icon: SiGithubactions, color: "#2088FF" },
  Jupyter: { Icon: SiJupyter, color: "#F37626" },
  "Google Colab": { Icon: SiGooglecolab, color: "#F9AB00" },
};
