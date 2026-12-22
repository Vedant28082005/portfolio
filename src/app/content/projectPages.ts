// Facts here come only from the resume, the existing site copy, the public PhysAgent README, and the owner's own project notes.
export interface ProjectPage {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  overview: string[];
  figure?: { caption: string; flow: boolean; nodes: { title: string; detail: string }[] };
  goal: string[];
  hardware: string[];
  built: string[];
  howItWorks?: string[];
  examples?: string[];
  outcome?: string[];
  stack: string[];
  repo?: string;
}

export const PROJECT_PAGES: ProjectPage[] = [
  {
    slug: 'edge-home',
    title: 'Edge Home',
    seoTitle: 'Edge Home: Local LLM Smart-Home Agent on Raspberry Pi 5 | Vedant Sutariya',
    seoDescription:
      'Edge Home is a college minor project: a multimodal LLM agent for smart-home IoT that runs on Raspberry Pi 5 edge hardware, with voice, vision and ESP32 nodes.',
    tagline: 'Multimodal LLM agent for smart-home IoT, running on the edge · Minor project · In progress',
    overview: [
          "Edge Home is my minor project: a smart-home assistant whose intelligence runs on local hardware instead of the cloud. Commands come from a React dashboard and an Android app, and a language model on a Raspberry Pi 5 turns them into actions for ESP32 nodes.",
          "The work is split across devices. The 8GB Pi runs the LLM, agent and MCP server, a second 4GB Pi handles vision with Qwen3-VL-2B and speech with whisper.cpp, and a Jetson Nano runs YOLO. All nodes are linked over Tailscale.",
          "The research side builds on HomeBench: the plan is to fine-tune the model on its weakest category, invalid multi-device commands."
    ],
    figure: {
          "caption": "System layout, all nodes linked over Tailscale",
          "flow": false,
          "nodes": [
                {
                      "title": "Interfaces",
                      "detail": "React dashboard, Android app, voice"
                },
                {
                      "title": "Brain: Pi 5 (8GB)",
                      "detail": "LLM, agent, MCP server, dashboard backend"
                },
                {
                      "title": "Perception",
                      "detail": "Pi 5 (4GB): Qwen3-VL-2B and whisper.cpp. Jetson Nano: YOLO"
                },
                {
                      "title": "Devices",
                      "detail": "Modular ESP32 nodes (Arduino + FreeRTOS)"
                }
          ]
    },
    goal: [
      'Build an LLM-enabled multimodal agentic AI framework for smart-home IoT that runs on local edge hardware, benchmarked against the HomeBench metrics.',
    ],
    hardware: [
      'Raspberry Pi 5 (8GB): LLM, agent, MCP server and dashboard backend.',
      'Raspberry Pi 5 (4GB): Qwen3-VL-2B vision-language model (Q4_K_M) and whisper.cpp speech-to-text.',
      'Jetson Nano (4GB): YOLO object detection.',
      'ESP32 nodes (Arduino + FreeRTOS), designed to be added or removed modularly. All nodes connected over Tailscale.',
    ],
    built: [
      'Simulated the full setup with stock Qwen2.5-7B doing tool calling on a laptop and on a Raspberry Pi 5.',
      'Benchmarked small vision-language models on a PC and chose Qwen3-VL-2B for the 4GB Pi.',
      'Scoped the fine-tuning work to the weakest HomeBench category (invalid multi-device commands). A React + Tailwind dashboard and an Android app are the control surfaces.',
    ],
    outcome: ['Status: in progress. Testing the vision model on the Pi and the fine-tuning are the current work.'],
    stack: ['Raspberry Pi 5', 'Qwen2.5', 'Qwen3-VL', 'whisper.cpp', 'YOLO', 'ESP32', 'React', 'Tailscale'],
  },
  {
    slug: 'homebench',
    title: 'HomeBench Model',
    seoTitle: 'HomeBench: LoRA-Tuned Qwen2.5-7B for Smart-Home Commands | Vedant Sutariya',
    seoDescription:
      'Qwen2.5-7B-Instruct fine-tuned with LoRA on the HomeBench smart-home benchmark, then quantized and benchmarked on a Raspberry Pi 5 (8GB) for edge deployment.',
    tagline: 'Fine-tuned smart-home LLM for edge deployment · In progress',
    overview: [
          "HomeBench is an ACL 2025 benchmark for smart-home instructions. This project fine-tunes Qwen2.5-7B-Instruct on it with LoRA, which trains a small set of adapter weights instead of the whole model.",
          "The tuned model is then quantized so it fits small hardware, and benchmarked on a Raspberry Pi 5 (8GB) to see how it behaves at the edge. It is the model side of the Edge Home project."
    ],
    figure: {
          "caption": "From benchmark to edge device",
          "flow": true,
          "nodes": [
                {
                      "title": "HomeBench",
                      "detail": "ACL 2025 smart-home instruction benchmark"
                },
                {
                      "title": "LoRA fine-tuning",
                      "detail": "Supervised, on Qwen2.5-7B-Instruct"
                },
                {
                      "title": "Quantization",
                      "detail": "Smaller model for edge hardware"
                },
                {
                      "title": "Raspberry Pi 5 (8GB)",
                      "detail": "Benchmarked on the edge"
                }
          ]
    },
    goal: ['Make an open LLM better at following smart-home instructions, measured on HomeBench, and run it on edge hardware.'],
    hardware: ['Raspberry Pi 5 (8GB) used to benchmark the quantized model.'],
    built: [
      'Fine-tuned Qwen2.5-7B-Instruct on HomeBench (the ACL 2025 smart-home instruction benchmark) with LoRA supervised fine-tuning.',
      'Quantized the model and benchmarked it on a Raspberry Pi 5.',
    ],
    outcome: ['Status: evaluating edge deployment of the quantized model. It feeds the Edge Home project.'],
    stack: ['Qwen2.5', 'LoRA', 'HomeBench', 'Quantization', 'Raspberry Pi 5'],
  },
  {
    slug: 'sign-language-translator',
    title: 'Sign Language Translator',
    seoTitle: 'Sign Language Translator: Live ASL to Speech | Vedant Sutariya',
    seoDescription:
      'A live American Sign Language to audio translator that recognises whole signs with pretrained models, built on a laptop first and then moved to a Raspberry Pi 5.',
    tagline: 'Live ASL to speech · In progress',
    overview: [
          "A live translator that turns American Sign Language into spoken audio. It recognises whole signs as words rather than spelling letter by letter, because an earlier letter-level attempt was unreliable.",
          "The approach is to build the pipeline around existing pretrained models with a general vocabulary instead of training a new one. It is being built and tested on a laptop first, then moved to a Raspberry Pi 5."
    ],
    figure: {
          "caption": "Planned pipeline",
          "flow": true,
          "nodes": [
                {
                      "title": "Live signing",
                      "detail": "American Sign Language"
                },
                {
                      "title": "Pretrained models",
                      "detail": "Word-level sign recognition"
                },
                {
                      "title": "Speech",
                      "detail": "Recognised words spoken as audio"
                },
                {
                      "title": "Hardware",
                      "detail": "Laptop first, then Raspberry Pi 5"
                }
          ]
    },
    goal: ['Translate signed words into spoken audio in real time.'],
    hardware: ['Laptop first, then a Raspberry Pi 5 (4GB or 8GB).'],
    built: [
      'Chose American Sign Language and word-level sign recognition. An earlier letter-by-letter (fingerspelling) attempt was unreliable.',
      'Building the pipeline around existing pretrained models with a general vocabulary, with no training from scratch.',
    ],
    outcome: ['Status: in progress. The laptop version comes first.'],
    stack: ['ASL', 'Pretrained models', 'Raspberry Pi 5', 'Edge AI'],
  },
  {
    slug: 'sensor-dashboard',
    title: 'Sensor Dashboard',
    seoTitle: 'Sensor Dashboard: Arduino I2C Sensors + React | Vedant Sutariya',
    seoDescription:
      'Live sensor dashboard: an Arduino reads ENS160 and AHT21 I2C sensors over serial and a React app plots temperature, humidity, CO and TVOC. Team of 3.',
    tagline: 'Live sensor visualisation with Arduino and React · Team of 3 · Apr–May 2026',
    overview: [
          "A team project that turns raw air-quality readings into something you can watch. An Arduino reads two I2C sensors, the ENS160 for CO and TVOC and the AHT21 for temperature and humidity, and streams the values to a computer over a serial connection.",
          "I built the React dashboard on the receiving end. It reads the serial stream and draws live, timestamped graphs in the browser, so changes in the air show up as they happen."
    ],
    figure: {
          "caption": "Data path from sensor to graph",
          "flow": true,
          "nodes": [
                {
                      "title": "Sensors",
                      "detail": "ENS160 (CO, TVOC) and AHT21 (temperature, humidity) on I2C"
                },
                {
                      "title": "Arduino",
                      "detail": "Reads the sensors, firmware in Embedded C / AVR C"
                },
                {
                      "title": "Serial link",
                      "detail": "Readings streamed to the computer"
                },
                {
                      "title": "React dashboard",
                      "detail": "Live timestamped graphs in the browser"
                }
          ]
    },
    goal: [
      'Read temperature, humidity, CO and TVOC values from I2C environmental sensors and show them as live, timestamped graphs in a browser.',
    ],
    hardware: [
      'ENS160 air-quality sensor (CO, TVOC) and AHT21 temperature/humidity sensor, both on the I2C bus.',
      'Arduino (AVR) as the sensor host, sending readings to the computer over a serial connection.',
      'Firmware stack: Embedded C / AVR C. Dashboard stack: React and Vite.',
    ],
    built: [
      'I built the React dashboard that reads the Arduino’s serial stream and renders live timestamped graphs of the sensor values.',
      'The sensor side runs Arduino firmware written in Embedded C / AVR C. This was a team project with three people.',
    ],
    stack: ['Arduino', 'ESP32', 'Raspberry Pi', 'React', 'Vite', 'Embedded C', 'AVR C'],
  },
  {
    slug: 'autobot',
    title: 'AUTOBOT',
    seoTitle: 'AUTOBOT: ROS2 Jazzy SLAM Robot with LiDAR | Vedant Sutariya',
    seoDescription:
      'AUTOBOT is an autonomous navigation robot built on ROS2 Jazzy, a TG30 LiDAR and SLAM, with odometry sync and PWM motor control on a Raspberry Pi 5.',
    tagline: 'Autonomous navigation platform · ROS2 Jazzy · In progress',
    overview: [
          "AUTOBOT is a small autonomous robot platform that maps its surroundings and keeps track of where it is. A TG30 LiDAR scans the space, and SLAM on ROS2 Jazzy turns those scans into a map, all running on a Raspberry Pi 5 with Ubuntu 24.04.",
          "On the drive side, odometry is synchronised with the sensing and the motors are controlled through PWMA and PWMB signals. Integration of an OpenManipulator-X arm is in progress."
    ],
    figure: {
          "caption": "From scan to motion",
          "flow": true,
          "nodes": [
                {
                      "title": "TG30 LiDAR",
                      "detail": "Scans the surroundings"
                },
                {
                      "title": "ROS2 Jazzy + SLAM",
                      "detail": "Maps and localises on a Raspberry Pi 5"
                },
                {
                      "title": "Odometry sync",
                      "detail": "Odometry synchronisation"
                },
                {
                      "title": "Motor control",
                      "detail": "PWMA / PWMB signals drive the motors"
                }
          ]
    },
    goal: [
      'Build a small autonomous mobile robot that can map its surroundings and navigate using LiDAR-based SLAM.',
    ],
    hardware: [
      'Raspberry Pi 5 running Ubuntu 24.04 as the on-board computer.',
      'TG30 LiDAR for scanning and SLAM.',
      'Drive motors controlled through PWMA / PWMB signals.',
      'OpenManipulator-X arm, integration in progress.',
    ],
    built: [
      'A ROS2 Jazzy workspace combining the TG30 LiDAR and SLAM.',
      'Odometry synchronisation and motor control over PWMA / PWMB.',
    ],
    outcome: ['Status: in progress. Integration of the OpenManipulator-X arm is the current work.'],
    stack: ['ROS2', 'Python', 'Raspberry Pi 5', 'LiDAR', 'SLAM', 'Ubuntu 24.04'],
    repo: 'https://github.com/Vedant28082005/amr-ros2-workspace',
  },
  {
    slug: 'physagent',
    title: 'PhysAgent',
    seoTitle: 'PhysAgent: ESP32 MCP Server on ESP-IDF + FreeRTOS | Vedant Sutariya',
    seoDescription:
      'PhysAgent is an MCP server for the ESP32: ESP-IDF v5.2 and FreeRTOS firmware with 25 tools over WebSocket JSON-RPC, driven by a local Llama 3 agent.',
    tagline: 'A universal MCP server for the ESP32 · Natural language in, real-world outputs',
    overview: [
          "PhysAgent is meant to be Arduino for AI agents: flash an ESP32 once, and any MCP-aware client can control its hardware over a single WebSocket. The firmware runs an MCP server with 25 tools across GPIO, PWM, ADC, I2C, NeoPixel and a task runtime.",
          "On the laptop, a Python agent turns plain English into those tool calls. A regex fast-path handles common commands instantly, a local Llama 3 8B model extracts structured intent for everything else, and a deterministic dispatcher builds every call, so the model never touches the hardware directly. Tasks such as blinking a pin on a schedule are stored on the board and survive a power cycle."
    ],
    figure: {
          "caption": "How a command reaches the hardware",
          "flow": true,
          "nodes": [
                {
                      "title": "You or any MCP client",
                      "detail": "Claude, ChatGPT, a local Llama, a script or the dashboard"
                },
                {
                      "title": "Agent (Python)",
                      "detail": "Regex fast-path, then Llama 3 8B intent, then dispatcher"
                },
                {
                      "title": "ESP32 MCP server",
                      "detail": "25 tools over WebSocket JSON-RPC on port 8765"
                },
                {
                      "title": "Drivers",
                      "detail": "GPIO, PWM, ADC, I2C, NeoPixel, task runtime"
                }
          ]
    },
    goal: [
      'Make an ESP32 controllable by any AI agent or UI through one interface, so an instruction like “blink pin 2 every 3 seconds” turns into real GPIO output.',
    ],
    hardware: [
      'ESP32 running ESP-IDF v5.2 and FreeRTOS.',
      'Peripheral driver registry covering 7 drivers (for example GPIO and motor control).',
      'Agent host: any laptop (Windows, macOS or Linux) running Python 3.10+ and a local Llama 3 8B model via Ollama.',
    ],
    built: [
      'Firmware with 25 MCP tools across 7 drivers, exposed as WebSocket JSON-RPC 2.0, plus an autonomous task runtime with NVS persistence.',
      'A Python agent with a three-layer interface: regex fast-path, constrained JSON intent, and a deterministic dispatcher, with sandboxed host file operations.',
      'Three ways to drive the board: a terminal agent, a single-file HTML dashboard, and the raw MCP endpoint for clients such as Claude or ChatGPT.',
    ],
    howItWorks: [
      'The ESP32 runs an MCP server in firmware and listens for JSON-RPC 2.0 over a single WebSocket on port 8765. Any MCP-aware client (Claude, ChatGPT, a local Llama, a Python script or a browser dashboard) can connect and call the board’s tools.',
      'Layer 1 of the agent is a regex fast-path that handles common commands instantly. Layer 2 sends anything else to a local Llama 3 8B model through Ollama, which only emits strict JSON intent and never calls tools directly. Layer 3 is a deterministic Python dispatcher that builds every tool call and sends it to the ESP32.',
      'Peripherals are added through a driver registry in the firmware. A driver has a name, a version, an optional init hook and a table of tools, and adding a new peripheral means adding one file without touching the dispatcher or manifest.',
      'Autonomous tasks such as blinking a pin on a schedule are deployed to the board’s task runtime and persisted in NVS, so they survive a power cycle.',
      'Host file tools (saving CSV logs, notes) are sandboxed to a single workspace directory, and shell execution is deliberately not exposed to the agent.',
    ],
    examples: [
      '“blink pin 2 every 3 seconds with 500ms on time”',
      '“read sensors 10 times” (AHT21 and ENS160 over I2C)',
      '“motor on d23 d24 d25 forward at 60 percent”',
      '“log 60 sensor readings to today.csv”',
      '“watch pin 0 for button presses” (GPIO interrupt watching)',
    ],
    stack: ['ESP-IDF', 'FreeRTOS', 'ESP32', 'MCP', 'Python', 'Ollama'],
    repo: 'https://github.com/Vedant28082005/physagent',
  },
  {
    slug: 'llm-iot',
    title: 'LLM + IoT',
    seoTitle: 'LLM + IoT: ESP32 DHT11 Sensor Summaries with Ollama | Vedant Sutariya',
    seoDescription:
      'An ESP32 with DHT11 sensors posts readings to a Flask gateway that asks a locally hosted Ollama LLM to describe room conditions in plain language.',
    tagline: 'ESP32 sensor data summarised by a local LLM · Sep 2025',
    overview: [
          "An experiment in giving sensor data a plain-language voice. An ESP32 with DHT11 sensors posts temperature and humidity readings to a Flask API gateway.",
          "For each reading, the gateway asks a locally hosted Ollama LLM to describe the room conditions, so the output reads like a person describing the room instead of a pair of numbers."
    ],
    figure: {
          "caption": "From reading to sentence",
          "flow": true,
          "nodes": [
                {
                      "title": "ESP32 + DHT11",
                      "detail": "Temperature and humidity readings"
                },
                {
                      "title": "Flask API gateway",
                      "detail": "Receives each reading"
                },
                {
                      "title": "Ollama LLM",
                      "detail": "Locally hosted model"
                },
                {
                      "title": "Summary",
                      "detail": "Plain-language description of the room"
                }
          ]
    },
    goal: ['Turn raw temperature and humidity readings into a short, readable description of room conditions using a locally hosted LLM.'],
    hardware: ['ESP32 with DHT11 temperature and humidity sensors.', 'A computer running the Flask gateway and a local Ollama model.'],
    built: [
      'An ESP32 that sends DHT11 readings to a Flask API gateway.',
      'A gateway that triggers a locally hosted Ollama LLM to generate a descriptive summary of room conditions from each reading.',
    ],
    stack: ['ESP32', 'Ollama', 'Flask', 'Python', 'IoT'],
  },
  {
    slug: 'iot-ml',
    title: 'IoT + ML',
    seoTitle: 'IoT + ML: ESP32 Random Forest Weather Classifier | Vedant Sutariya',
    seoDescription:
      'A Random Forest weather classifier served by Flask that predicts conditions from temperature and humidity streamed periodically by an ESP32.',
    tagline: 'Weather classification from ESP32 readings · Aug 2025',
    overview: [
          "A weather classifier at the edge of an IoT pipeline. An ESP32 streams temperature and humidity at regular intervals to a Flask server.",
          "The server holds a Random Forest model trained with Scikit-learn and returns the predicted weather condition for each reading, so the device stays simple while the model does the classification."
    ],
    figure: {
          "caption": "From reading to prediction",
          "flow": true,
          "nodes": [
                {
                      "title": "ESP32",
                      "detail": "Streams temperature and humidity periodically"
                },
                {
                      "title": "Flask server",
                      "detail": "Receives the readings"
                },
                {
                      "title": "Random Forest",
                      "detail": "Trained with Scikit-learn"
                },
                {
                      "title": "Prediction",
                      "detail": "Weather condition for each reading"
                }
          ]
    },
    goal: ['Classify weather conditions automatically from temperature and humidity data streamed by an ESP32.'],
    hardware: ['ESP32 streaming temperature and humidity at regular intervals.', 'A computer hosting the Flask server and the trained model.'],
    built: [
      'A Random Forest classifier trained with Scikit-learn.',
      'A Flask server that receives the ESP32’s periodic readings and returns the predicted condition.',
    ],
    stack: ['ESP32', 'Scikit-learn', 'Flask', 'Python', 'ML'],
  },
  {
    slug: 'rpi-agent',
    title: 'RPi Agent',
    seoTitle: 'RPi Agent: Gemini AI Agent for Raspberry Pi 5 GPIO | Vedant Sutariya',
    seoDescription:
      'A Gemini-powered agent environment with an HMI for programming Raspberry Pi 5 GPIO pins, using a sandbox agent and a separate code-generation agent.',
    tagline: 'Gemini-powered agent for Raspberry Pi 5 GPIO · Feb–Mar 2026',
    overview: [
          "RPi Agent lets you program Raspberry Pi 5 GPIO pins by describing what you want. A Gemini-powered agent environment with a Flask-based HMI takes the request.",
          "Two agents split the work: a sandbox agent that manages the Python libraries the task needs, and a separate code-generation agent that writes the GPIO code."
    ],
    figure: {
          "caption": "From request to GPIO",
          "flow": true,
          "nodes": [
                {
                      "title": "HMI",
                      "detail": "Flask-based interface for your request"
                },
                {
                      "title": "Sandbox agent",
                      "detail": "Manages Python libraries"
                },
                {
                      "title": "Code-generation agent",
                      "detail": "Writes the GPIO code"
                },
                {
                      "title": "Raspberry Pi 5",
                      "detail": "Programs the GPIO pins"
                }
          ]
    },
    goal: ['Let a user program Raspberry Pi 5 GPIO pins through an AI agent and a simple human-machine interface.'],
    hardware: ['Raspberry Pi 5 and its GPIO pins.', 'Gemini API for the agents, Flask for the HMI, Python for the generated code.'],
    built: [
      'A Gemini-powered agent environment with an HMI for programming GPIO pins.',
      'A sandbox agent that manages Python libraries, and a separate code-generation agent that writes the GPIO code.',
    ],
    stack: ['Raspberry Pi', 'Gemini API', 'Flask', 'Python', 'AI Agent'],
  },
];

export function getProjectPage(slug: string | undefined) {
  return PROJECT_PAGES.find((p) => p.slug === slug);
}
