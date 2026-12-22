// Shared project store — admin writes here, ProjectsSection reads from here.
export interface Project {
  slug?: string;
  status: string;
  statusColor: string;
  title: string;
  subtitle: string;
  desc: string;
  stack: string[];
  repo: string;
}

export const DEFAULT_PROJECTS: Project[] = [
  {
    slug: 'edge-home',
    status: 'BUILDING',
    statusColor: 'bg-[#FF6B2B]',
    title: 'EDGE HOME',
    subtitle: 'Multimodal LLM Agent for Smart-Home IoT',
    desc: "Minor project: a smart-home assistant that runs on local hardware instead of the cloud. A language model on a Raspberry Pi 5 handles commands, a second Pi adds voice and vision, a Jetson Nano runs YOLO, and ESP32 nodes control the devices.",
    stack: ['Raspberry Pi 5', 'Qwen3-VL', 'whisper.cpp', 'YOLO', 'ESP32'],
    repo: '',
  },
  {
    slug: 'physagent',
    status: 'ACTIVE',
    statusColor: 'bg-[#00FF88]',
    title: 'PHYSAGENT',
    subtitle: 'MCP Server for the ESP32',
    desc: "Flash an ESP32 once and any AI agent can control it. Firmware on ESP-IDF v5.2 and FreeRTOS exposes 25 MCP tools over WebSocket JSON-RPC, and a local Llama 3 agent turns plain English like “blink pin 2 every 3 seconds” into real GPIO output.",
    stack: ['ESP-IDF', 'FreeRTOS', 'ESP32', 'MCP', 'Python', 'Ollama'],
    repo: 'https://github.com/Vedant28082005/physagent',
  },
  {
    slug: 'autobot',
    status: 'BUILDING',
    statusColor: 'bg-[#FF6B2B]',
    title: 'AUTOBOT',
    subtitle: 'Autonomous Navigation Platform',
    desc: "A small autonomous robot that maps its surroundings. ROS2 Jazzy with a TG30 LiDAR and SLAM runs on a Raspberry Pi 5, with odometry sync and motor control via PWMA/PWMB. OpenManipulator-X arm integration is in progress.",
    stack: ['ROS2', 'Python', 'RPi5', 'LiDAR', 'SLAM', 'Ubuntu 24.04'],
    repo: 'https://github.com/Vedant28082005/amr-ros2-workspace',
  },
  {
    slug: 'homebench',
    status: 'IN PROGRESS',
    statusColor: 'bg-[#FF6B2B]',
    title: 'HOMEBENCH MODEL',
    subtitle: 'Fine-Tuned Smart-Home LLM',
    desc: "Qwen2.5-7B-Instruct fine-tuned with LoRA on HomeBench, an ACL 2025 smart-home instruction benchmark. The model is then quantized and benchmarked on a Raspberry Pi 5 to test edge deployment.",
    stack: ['Qwen2.5', 'LoRA', 'HomeBench', 'Raspberry Pi 5'],
    repo: '',
  },
  {
    slug: 'sign-language-translator',
    status: 'IN PROGRESS',
    statusColor: 'bg-[#FF6B2B]',
    title: 'SIGN LANGUAGE TRANSLATOR',
    subtitle: 'Live ASL to Speech',
    desc: "A live American Sign Language to speech translator. It recognises whole signs as words using pretrained models, with no training from scratch, and is built on a laptop first before moving to a Raspberry Pi 5.",
    stack: ['ASL', 'Pretrained models', 'Raspberry Pi 5'],
    repo: '',
  },
  {
    slug: 'sensor-dashboard',
    status: 'SHIPPED',
    statusColor: 'bg-[#6B7280]',
    title: 'SENSOR DASHBOARD',
    subtitle: 'Live Sensor Visualisation · Team of 3',
    desc: "A team project that turns air-quality data into live graphs. An Arduino reads ENS160 and AHT21 I2C sensors (temperature, humidity, CO, TVOC) and sends them over serial to a React dashboard that plots timestamped readings in the browser.",
    stack: ['Arduino', 'ESP32', 'Raspberry Pi', 'React', 'Vite', 'Embedded C', 'AVR C'],
    repo: '',
  },
  {
    slug: 'llm-iot',
    status: 'SHIPPED',
    statusColor: 'bg-[#6B7280]',
    title: 'LLM + IoT',
    subtitle: 'ESP32 × Local LLM Integration',
    desc: "An ESP32 with DHT11 sensors posts readings to a Flask API gateway. The gateway asks a locally hosted Ollama LLM to describe the room conditions in plain language, turning raw numbers into a readable summary.",
    stack: ['ESP32', 'Ollama', 'Flask', 'Python', 'IoT'],
    repo: '',
  },
  {
    slug: 'iot-ml',
    status: 'SHIPPED',
    statusColor: 'bg-[#6B7280]',
    title: 'IoT + ML',
    subtitle: 'Edge Weather Classifier',
    desc: "A Random Forest weather classifier served by Flask. An ESP32 streams temperature and humidity periodically, and the server predicts the weather condition for each reading.",
    stack: ['ESP32', 'Scikit-learn', 'Flask', 'Python', 'ML'],
    repo: '',
  },
  {
    slug: 'rpi-agent',
    status: 'SHIPPED',
    statusColor: 'bg-[#6B7280]',
    title: 'RPi AGENT',
    subtitle: 'Gemini-Powered AI Agent for Raspberry Pi GPIO',
    desc: "A Gemini-powered agent with a Flask HMI for programming Raspberry Pi 5 GPIO pins in plain language. A sandbox agent manages Python libraries and a separate code-generation agent writes the GPIO code.",
    stack: ['Raspberry Pi', 'Gemini API', 'Flask', 'Python', 'AI Agent'],
    repo: '',
  },
];

const STORAGE_KEY = 'portfolio_projects';

export function getProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Project[];
  } catch {
    // ignore
  }
  return DEFAULT_PROJECTS;
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  // Dispatch a custom event so ProjectsSection can re-render live
  window.dispatchEvent(new Event('projects-updated'));
}

export const STATUS_OPTIONS = [
  { label: 'ACTIVE',      color: 'bg-[#00FF88]' },
  { label: 'BUILDING',    color: 'bg-[#FF6B2B]' },
  { label: 'IN PROGRESS', color: 'bg-[#FF6B2B]' },
  { label: 'SHIPPED',     color: 'bg-[#6B7280]' },
  { label: 'PAUSED',      color: 'bg-[#6B7280]' },
];
