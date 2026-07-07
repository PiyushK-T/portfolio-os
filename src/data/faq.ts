export type FAQAction =
  | {
      type: "text";
      answer: string;
    }
  | {
      type: "link";
      url: string;
    }
  | {
      type: "pdf";
      file: string;
    }
  | {
      type: "window";
      window: string;
    };

export type FAQItem = {
  question: string;
  action: FAQAction;
//  action:
//     | { type: "text"; answer: string }
//     | { type: "link"; url: string }
//     | { type: "pdf"; file: string }
//     | { type: "window"; window: string };
};

export type FAQCategory = {
  category: string;
  items: FAQItem[];
};

export const faq: FAQCategory[] = [
  {
    category: "About You",
    items: [
      {
        question: "Who are you?",
        action: {
          type: "text",
          answer:
            "Hi! I'm Piyush Kataktalware, a Computer Science graduate student at Stevens Institute of Technology. I enjoy building full-stack applications, interactive interfaces, and experimenting with creative UI concepts.",
        },
      },
      {
        question: "Tell me about yourself.",
        action: {
          type: "text",
          answer:
            "I'm a software developer passionate about frontend engineering, backend systems, and creating memorable user experiences. I like turning ordinary websites into interactive experiences.",
        },
      },
      {
        question: "What are you studying?",
        action: {
          type: "text",
          answer:
            "I'm pursuing a Master's in Computer Science at Stevens Institute of Technology.",
        },
      },
      {
        question: "What are you looking for?",
        action: {
          type: "text",
          answer:
            "I'm looking for Software Engineer and Full Stack Developer opportunities where I can build products that people enjoy using.",
        },
      },
    ],
  },

  {
    category: "Projects",
    items: [
      {
        question: "What projects have you built?",
        action: {
          type: "text",
          answer:
            "Portfolio OS, ServiceEasy, URL Shortener, CampusPulse and several academic full-stack applications.",
        },
      },
      {
        question: "Which project are you most proud of?",
        action: {
          type: "text",
          answer:
            "This Portfolio OS. It combines frontend engineering, state management, animations and desktop interaction into a unique portfolio experience.",
        },
      },
      {
        question: "What technologies do you use?",
        action: {
          type: "text",
          answer:
            "React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Docker, Kubernetes, Tailwind CSS, Framer Motion and more.",
        },
      },
      {
        question: "Browse all projects",
        action: {
            type: "window",
            window: "files",
        },
        },
    ],
  },

  {
    category: "Skills",
    items: [
      {
        question: "What languages do you know?",
        action: {
          type: "text",
          answer:
            "JavaScript, TypeScript, Java, Python, C++, SQL and HTML/CSS.",
        },
      },
      {
        question: "What frameworks have you used?",
        action: {
          type: "text",
          answer:
            "React, Express, Tailwind CSS, Framer Motion and Three.js.",
        },
      },
      {
        question: "Do you know cloud technologies?",
        action: {
          type: "text",
          answer:
            "Yes. I've worked with Docker, Kubernetes and CI/CD pipelines and I'm continuously learning cloud infrastructure.",
        },
      },
      {
        question: "Do you have backend experience?",
        action: {
          type: "text",
          answer:
            "Yes. I've built REST APIs, authentication systems, databases and full-stack applications.",
        },
      },
    ],
  },

  {
    category: "Resume",
    items: [
      {
        question: "Can I view your resume?",
        action: {
          type: "pdf",
          file: "./assets/resume.pdf",
        },
      },
      {
        question: "What experience do you have?",
        action: {
          type: "text",
          answer:
            "I've worked on full-stack web applications, backend APIs, academic projects and personal software projects.",
        },
      },
    ],
  },

  {
    category: "Contact",
    items: [
      {
        question: "How can I contact you?",
        action: {
          type: "link",
          url: "mailto:piyushkataktalware@gmail.com",
        },
      },
      {
        question: "Where is your GitHub?",
        action: {
          type: "link",
          url: "https://github.com/PiyushK-T",
        },
      },
      {
        question: "Where is your LinkedIn?",
        action: {
          type: "link",
          url: "https://linkedin.com/in/piyush-kataktalware",
        },
      },
    ],
  },

  {
    category: "Portfolio",
    items: [
      {
        question: "Why did you build this website?",
        action: {
          type: "text",
          answer:
            "I wanted my portfolio to demonstrate my frontend engineering skills instead of simply describing them.",
        },
      },
      {
        question: "How was this portfolio built?",
        action: {
          type: "text",
          answer:
            "React, TypeScript, Zustand, Tailwind CSS and Framer Motion.",
        },
      },
      {
        question: "Is the source code available?",
        action: {
          type: "link",
          url: "https://github.com/PiyushK-T/portfolio-os",
        },
      },
    ],
  },

  {
    category: "Easter Eggs",
    items: [
      {
        question: "Do you like coffee?",
        action: {
          type: "text",
          answer: "YES.",
        },
      },
      {
        question: "How many bugs were fixed?",
        action: {
          type: "text",
          answer: "Too many.",
        },
      },
      {
        question: "What's your favorite language?",
        action: {
          type: "text",
          answer: "The one that compiles.",
        },
      },
      {
        question: "Is this really an operating system?",
        action: {
          type: "text",
          answer: "Not quite... but it tries very hard.",
        },
      },
    ],
  },
];