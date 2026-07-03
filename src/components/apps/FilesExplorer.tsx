import { useState } from "react";
import { useWindowStore } from "../../store/useWindowStore";
import {useSystemStore} from "../../store/useSystemStore";
import {fileIcons} from "../../data/fileIcons";

// helper function to get the appropriate icon for a file based on its name and type
function getFileIcon(name: string, type: "folder" | "file") {
  if (type === "folder") return fileIcons.folder;

  const lower = name.toLowerCase();

  if (lower.endsWith(".pdf")) return fileIcons.pdf;

  if (lower.endsWith(".png") || lower.endsWith(".jpg"))
    return fileIcons.image;

  return fileIcons.text;
}

type Node = {
  name: string;
  type: "folder" | "file";
  children?: Node[];
};

// useSystemStore.getState().addLog("event");

const structure: Node[] = [
  {
    name: "Projects",
    type: "folder",
    children: [
      {
        name: "URL Shortener",
        type: "folder",
        children: [
          { name: "URL_Shortener_Overview.txt", type: "file" },
          { name: "URL_Shortener_Architecture.txt", type: "file" },
          { name: "URL_Shortener_Tech_Stack.txt", type: "file" },
          { name: "URL_Shortener_Links.txt", type: "file" },
        ],
      },
      {
        name: "ServiceEasy",
        type: "folder",
        children: [
          { name: "ServiceEasy_Overview.txt", type: "file" },
          { name: "ServiceEasy_Features.txt", type: "file" },
          { name: "ServiceEasy_Links.txt", type: "file" },
        ],
      },
      {
        name: "Portfolio OS",
        type: "folder",
        children: [
          { name: "Portfolio_OS_Overview.txt", type: "file" },
          { name: "Portfolio_OS_Tech_Stack.txt", type: "file" },
          { name: "Portfolio_OS_Links.txt", type: "file" },
        ],
      },
      {
        name: "Campus Pulse",
        type: "folder",
        children: [
          { name: "Campus_Pulse_Overview.txt", type: "file" },
          { name: "Campus_Pulse_Links.txt", type: "file" },
        ],
      },
      {
        name: "White Radish",
        type: "folder",
        children: [
          { name: "White_Radish_Overview.txt", type: "file" },
          { name: "White_Radish_Links.txt", type: "file" },
        ],
      },
      {
        name: "Rain Prediction",
        type: "folder",
        children: [
          { name: "Rain_Prediction_Overview.txt", type: "file" },
          { name: "Rain_Prediction_Links.txt", type: "file" },
        ],
      },
      {
        name: "3D Portfolio",
        type: "folder",
        children: [
          { name: "3D_Portfolio_Overview.txt", type: "file" },
          { name: "3D_Portfolio_Links.txt", type: "file" },
        ],
      },  
    ],
  },

  {
    name: "Skills.txt",
    type: "file",
  },

  {
    name: "Experience.txt",
    type: "file",
  },

  {
    name: "Contact.txt",
    type: "file",
  },

  {
    name: "Social Links.txt",
    type: "file",
  },
];

const fileContent: Record<string, string> = {
  // =========================
  // URL SHORTENER - API GATEWAY
  // =========================
  "Projects/URL Shortener/URL_Shortener_Overview.txt": `
URL SHORTENER PLATFORM
Microservices-based URL shortening platform with an API Gateway.

- Designed and implemented an API Gateway for a microservices architecture
- Built authentication, request tracing, rate limiting, and centralized error handling via middleware
- Implemented CI pipelines with GitHub Actions
- Service-level testing using Jest and Supertest
`,
  "Projects/URL Shortener/URL_Shortener_Architecture.txt": `
ARCHITECTURE

API Gateway Layer:
- Authentication middleware
- Request tracing
- Rate limiting
- Centralized error handling

Services:
- URL Shortener Service → MongoDB
- Redirect Service → hashing-based short URL generation
- Analytics Service → click-tracking per link

Deployment:
- Docker containers
- Kubernetes workloads
- GitHub Actions CI pipeline
`,
  "Projects/URL Shortener/URL_Shortener_Tech_Stack.txt": `
TECH STACK

API Gateway:
- TypeScript
- Node.js
- Express.js
- JWT
- Docker
- GitHub Actions
- Jest + Supertest

Web App (Bitly Clone):
- Node.js
- Express.js
- MongoDB
- Docker
- Kubernetes
- bcrypt.js
`,
  "Projects/URL Shortener/URL_Shortener_Links.txt": `
LINKS

API Gateway (Microservices):
https://github.com/PiyushK-T/url-shortner-platform

Web App (Docker + Kubernetes):
https://github.com/PiyushK-T/url-shortner-k8s
`,

  // =========================
  // SERVICEEASY
  // =========================
  "Projects/ServiceEasy/ServiceEasy_Overview.txt": `
SERVICEEASY
Web App for Electronic Device Service Centers.

- Service request and ticketing platform with role-based access
- Admin dashboards for managing service workflows
- Integrated Stripe payments for billing
- SendGrid email notifications for status updates
- Team project built in a collaborative Agile environment
`,
  "Projects/ServiceEasy/ServiceEasy_Features.txt": `
FEATURES

- Role-based access control (admin, technician, customer)
- Service request submission and tracking
- Admin dashboard for ticket management
- Stripe API integration for payments
- SendGrid API for automated email notifications
- MongoDB Atlas cloud database
`,
  "Projects/ServiceEasy/ServiceEasy_Links.txt": `
LINKS

GitHub:
https://github.com/PiyushK-T/ServiceEasy
`,

  // =========================
  // CAMPUS PULSE
  // =========================
  "Projects/Campus Pulse/Campus_Pulse_Overview.txt": `
CAMPUS PULSE
Student Event Management Platform — Team Project

- Built event creation and RSVP functionality with real-time updates
- Implemented local storage for offline access and improved user reliability
- Collaborative team project with iterative delivery

Tech: Node.js, Express.js, HTML, CSS
`,
  "Projects/Campus Pulse/Campus_Pulse_Links.txt": `
LINKS

GitHub:
https://github.com/PiyushK-T/Campus-Pulse
`,

  // =========================
  // WHITE RADISH
  // =========================
  "Projects/White Radish/White_Radish_Overview.txt": `
WHITE RADISH
Mobile Software Service for Farmers — Team Project

- Developed a mobile application delivering crop suggestions,
  weather updates, and market access to farmers
- Integrated live weather APIs for real-time data
- Implemented offline caching for rural usability with limited connectivity

Tech: Java, Figma
`,
  "Projects/White Radish/White_Radish_Links.txt": `
LINKS

GitHub:
https://github.com/PiyushK-T/White-Radish
`,

  // =========================
  // RAIN PREDICTION
  // =========================
  "Projects/Rain Prediction/Rain_Prediction_Overview.txt": `
RAIN PREDICTION
Machine Learning Project — Team Project

- Implemented a K-Nearest Neighbors (KNN) model achieving 84.46% prediction accuracy
- Performed data preprocessing and feature engineering on weather datasets
- Hyperparameter tuning to optimize model performance

Tech: Python, scikit-learn, pandas, NumPy
`,
  "Projects/Rain Prediction/Rain_Prediction_Links.txt": `
LINKS

GitHub:
https://github.com/PiyushK-T/rain-prediction-ml
`,

  // =========================
  // 3D PORTFOLIO
  // =========================
  "Projects/3D Portfolio/3D_Portfolio_Overview.txt": `
PERSONAL PORTFOLIO WEBSITE
Personal Project

- Designed a responsive portfolio website showcasing full-stack and 3D projects
- Integrated interactive 3D models created with Blender to enhance user engagement
- Built with React, Three.js, and Framer Motion for smooth animations

Tech: React, Three.js, Tailwind CSS, Framer Motion
`,
  "Projects/3D Portfolio/3D_Portfolio_Links.txt": `
LINKS

Live Site:
https://piyushk-t.github.io/3d-portfolio-website/
`,

  // =========================
  // PORTFOLIO OS
  // =========================
  "Projects/Portfolio OS/Portfolio_OS_Overview.txt": `
PORTFOLIO OS
This very website — a browser-based OS simulation built to showcase engineering skills interactively.

Features:
- Draggable window manager
- Virtual file explorer (you are here)
- Terminal with command interface
- System monitor
- Boot + BIOS sequence on load

Built as a personal project to turn a portfolio into an experience rather than a static page.
`,
  "Projects/Portfolio OS/Portfolio_OS_Tech_Stack.txt": `
TECH STACK

- React
- TypeScript
- Zustand (state management)
- Tailwind CSS
- Framer Motion
`,
  "Projects/Portfolio OS/Portfolio_OS_Links.txt": `
LINKS

GitHub:
https://github.com/PiyushK-T/portfolio-os
`,

  // =========================
  // ROOT FILES
  // =========================
  "Skills.txt": `
TECHNICAL SKILLS

Programming Languages:
- JavaScript, TypeScript, Java, Python, C++, C

Web Technologies:
- React.js, Node.js, Express.js, Three.js
- Tailwind CSS, Handlebars.js, REST APIs

Databases:
- MongoDB, MongoDB Atlas, Mongoose
- PostgreSQL, SQL Server

DevOps & Cloud:
- Docker, Kubernetes
- GitHub Actions, CI/CD
- AWS (EC2, S3)

Auth & Security:
- JWT, bcrypt.js, crypto
- Role-Based Access Control
- Stripe API, SendGrid API

Testing & Tools:
- Jest, Supertest, Postman
- VS Code, Figma, Blender
- MongoDB Compass, Android Studio, Git

Concepts:
- System Design Basics
- Microservices Architecture
- Database Design
`,

  "Experience.txt": `
EXPERIENCE

Full Stack Developer Intern – RobIN Automotives
Pune, India | 09/2021 – 06/2022

- Developed a full-stack EV service platform supporting complaint management,
  order tracking, and service center workflows
- Built and evaluated ML models for customer review analysis using
  Logistic Regression, Linear SVC, and Bernoulli Naive Bayes
- Collaborated in a 4-member Agile team using Git-based version control
  and iterative delivery

Tech: JavaScript, React.js, Node.js, Express.js, MongoDB, Tailwind CSS


EDUCATION

Stevens Institute of Technology, Hoboken, NJ
M.S. in Computer Science | 09/2023 – 05/2025

Pune Institute of Computer Technology, Pune, India
B.E. in Computer Engineering | 07/2018 – 07/2022


CERTIFICATIONS

DevOps for Beginners: Docker, Kubernetes, Cloud, CI/CD – Udemy
https://www.udemy.com/certificate/UC-82034b16-9a51-4800-be3c-bce0d1801e84/
Issued: 10/2025
`,

  "Contact.txt": `
CONTACT

Email:
piyushdkataktalware@gmail.com

Phone:
302-390-3862

Location:
Jersey City, NJ

LinkedIn:
https://www.linkedin.com/in/piyush-kataktalware/

Portfolio:
https://piyushk-t.github.io/3d-portfolio-website/

GitHub:
https://github.com/PiyushK-T
`,

  "Social Links.txt": `
SOCIAL LINKS

GitHub:
https://github.com/PiyushK-T

LinkedIn:
https://www.linkedin.com/in/piyush-kataktalware/

Portfolio:
https://piyushk-t.github.io/3d-portfolio-website/
`,

  "About.txt": `
ABOUT

Piyush Devendra Kataktalware
Full Stack Developer | M.S. Computer Science, Stevens Institute of Technology

Experience building scalable web applications using Node.js, React.js,
Docker, and Kubernetes. Strong background in RESTful API development,
database design (MongoDB, SQL), and CI/CD pipelines for cloud-based deployments.

Work Authorization:
F-1 OPT (STEM Eligible)
Authorized to work in the U.S. without employer sponsorship until July 17, 2026.

This OS-style portfolio was built to turn a resume into an interactive experience.
`,
};

function getNodesAtPath(nodes: Node[], path: string[]): Node[] {
  let current = nodes;
  for (const p of path) {
    const next = current.find((n) => n.name === p);
    if (next?.children) current = next.children;
    else return [];
  }
  return current;
}

function SidebarTree({
  nodes, path, currentPath, onNavigate, depth = 0,
}: {
  nodes: Node[];
  path: string[];
  currentPath: string[];
  onNavigate: (p: string[]) => void;
  depth?: number;
}) {
  return (
    <div>
      {nodes.filter((n) => n.type === "folder").map((node) => {
        const nodePath = [...path, node.name];
        const isActive = currentPath.join("/").startsWith(nodePath.join("/"));
        return (
          <div key={node.name}>
            <div
              onClick={() => onNavigate(nodePath)}
              className={`flex items-center gap-1 cursor-pointer py-0.5 text-xs hover:bg-[#00ff66]/10 ${
                isActive ? "bg-[#00ff66]/20 text-[#00ff66]" : "opacity-70"
              }`}
              style={{ paddingLeft: `${(depth + 1) * 14}px` }}
            >
              <span className="text-[10px]">{isActive ? "▼" : "▶"}</span>
              <span></span>
              <span className="truncate">{node.name}</span>
            </div>
            {isActive && node.children && (
              <SidebarTree
                nodes={node.children}
                path={nodePath}
                currentPath={currentPath}
                onNavigate={onNavigate}
                depth={depth + 1}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

type Props = {
  startPath?: string[];
};

export default function FilesExplorer({ startPath = [] }: Props) {
  const [path, setPath] = useState<string[]>(startPath);
  const [selected, setSelected] = useState<string | null>(null);
  const { openWindow } = useWindowStore();

  const nodes = getNodesAtPath(structure, path);
  const fullPath = "/home/piyush/files" + (path.length ? "/" + path.join("/") : "");

  const handleClick = (node: Node) => {
    
    if (node.type === "folder") {
      setPath([...path, node.name]);
      setSelected(null);
    } else {
      setSelected(node.name);
      const filePath = [...path, node.name].join("/");
      const content = fileContent[filePath] || "No content available.";
      useSystemStore.getState().addLog(`File opened: ${node.name}`);
      openWindow("textfile", node.name, content);
    }
  };

  return (
    <div className="flex flex-col h-full text-[#00ff66]" style={{ fontFamily: '"HomeVideo", monospace' }}>
      {/* Path bar */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-[#00ff66]/30 text-xs shrink-0">
        {path.length > 0 && (
          <span
            onClick={() => { setPath(path.slice(0, -1)); setSelected(null); }}
            className="cursor-pointer opacity-60 hover:opacity-100 mr-1"
          >
            ←
          </span>
        )}
        <span className="opacity-50 truncate">{fullPath}</span>
      </div>

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-[180px] border-r border-[#00ff66]/30 overflow-y-auto hide-scrollbar shrink-0 py-2">
          <div className="px-3 py-0.5 text-[9px] opacity-30 uppercase tracking-widest mb-1">
            {/* Navigation */}
          </div>
          <SidebarTree
            nodes={structure}
            path={[]}
            currentPath={path}
            onNavigate={(p) => { setPath(p); setSelected(null); }}
          />
        </div>

        {/* Icon grid */}
        <div className="flex-1 p-4 overflow-y-auto hide-scrollbar">
          {nodes.length === 0 ? (
            <div className="opacity-30 text-xs">Empty folder</div>
          ) : (
            <div className="grid grid-cols-4 gap-3">
              {nodes.map((node) => (
                <div
                  key={node.name}
                  onClick={() => handleClick(node)}
                  className={`flex flex-col items-center gap-2 p-3 cursor-pointer border transition-colors
                    hover:bg-[#00ff66]/10 hover:border-[#00ff66]/40
                    ${selected === node.name
                      ? "bg-[#00ff66]/20 border-[#00ff66]/60"
                      : "border-transparent"
                    }`}
                >
                  <img
                    src={getFileIcon(node.name, node.type)}
                    alt={node.name}
                    className="w-12 h-12 pixel-icon object-contain pointer-events-none"
                  />

                  <span className="text-center text-[10px] leading-tight break-words w-full text-center opacity-90">
                    {node.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="border-t border-[#00ff66]/30 px-3 py-1 text-[10px] opacity-40 shrink-0">
        {nodes.length} item{nodes.length !== 1 ? "s" : ""}
        {selected ? `  ·  ${selected} selected` : ""}
      </div>
    </div>
  );
}