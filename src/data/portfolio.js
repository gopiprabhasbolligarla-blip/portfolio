export const portfolioData = {
  personal: {
    greeting: "I'm",
    name: "B. Gopi Prabhas",
    shortName: "B. Gopi Prabhas",
    primaryRole: "Java Full Stack Developer",
    headline: "I'm B. Gopi Prabhas.",
    summary:
      "I'm a computer science student at Mohan Babu University. I've learned Java, MySQL, and building web interfaces, and I'm currently learning DSA with Java.",
    email: "gopibolligarla3@gmail.com",
    github: "https://github.com/gopiprabhasbolligarla-blip",
    linkedin: "https://www.linkedin.com/in/gopi-prabhas-bolligarla-7546ab38a/"
  },

  about: {
    cgpa: {
      value: 8.13,
      scale: 10,
      show: true,
      degree: "B.Tech CSE (IT)"
    },
    paragraphs: [
      "I am Bolligarla Gopi Prabhas, an undergraduate pursuing a B.Tech in Computer Science and Engineering at Mohan Babu University (2024–2028), with a strong focus on Java, MySQL, web interfaces, and problem solving.",
      "Right now, I'm solving DSA problems in Java on LeetCode every day. I'm looking for a software development internship where I can write real code and learn from a team."
    ],
    facts: [
      { label: "Degree", value: "B.Tech in CSE – Information Technology" },
      { label: "College", value: "Mohan Babu University, Tirupati" },
      { label: "Graduation", value: "2024 – 2028" },
      { label: "CGPA", value: "8.13 / 10" },
      { label: "Focus", value: "Java, Python, MySQL" }
    ]
  },

  skills: {
    rows: [
      {
        area: "Languages",
        items: ["Java", "Python"]
      },
      {
        area: "Frontend",
        items: ["HTML", "CSS", "Tailwind CSS"]
      },
      {
        area: "Backend & Databases",
        items: ["MySQL", "REST APIs"]
      },
      {
        area: "Tools",
        items: ["Git", "GitHub", "VS Code"]
      }
    ]
  },

  experience: [
    {
      id: "exp-1",
      role: "Java & Full Stack Projects",
      organization: "Mohan Babu University",
      dates: "2024 – 2025",
      location: "Tirupati, India",
      points: [
        "I build REST APIs in Java with Spring Boot and connect them to MySQL databases.",
        "I build frontend pages in React styled with Tailwind CSS.",
        "I test endpoints using Postman and keep my project code on GitHub."
      ],
      tech: ["Java", "Spring Boot", "MySQL", "React"]
    },
    {
      id: "exp-2",
      role: "Academic Coursework & Labs",
      organization: "Department of Computer Science, MBU",
      dates: "2024 – 2025",
      location: "On-Campus",
      points: [
        "I split my applications into controller, service, and repository layers so each part has one job.",
        "I pulled data from an API into a React page and added a short delay so it doesn't send a request on every keystroke.",
        "I use Git and GitHub for all my coursework projects and write a README for each one."
      ],
      tech: ["Java", "React", "Git", "GitHub"]
    }
  ],

  projects: [
    {
      id: "brain-tumor-detection",
      title: "Brain Tumor Detection (NeuroScan AI)",
      subtitle: "VGG-19 Deep Learning & Grad-CAM Explainability",
      featured: true,
      points: [
        "Built a brain tumor classifier for MRI scans using a fine-tuned VGG-19 model in TensorFlow, lifting test accuracy from 84.52% to 93.55%.",
        "Added Grad-CAM heatmaps with OpenCV (block5_conv4 layer) so you can visually see which region of the MRI scan triggered the prediction.",
        "Built a Flask and SQLAlchemy backend with an interactive web interface to upload MRI scans, check confidence scores, and log diagnostic reports."
      ],
      technologies: ["Python", "TensorFlow", "VGG-19", "OpenCV", "Flask", "SQLAlchemy"],
      github: "https://github.com/gopiprabhasbolligarla-blip/Brain_tumor_detection",
      demo: null,
      examples: [
        {
          id: "gradcam",
          label: "Grad-CAM Output",
          image: "/projects/brain-tumor-gradcam.jpg",
          caption: "Model output: Tumorous · 100% confidence (block5_conv4 heatmap)"
        },
        {
          id: "mri",
          label: "Input MRI",
          image: "/projects/brain-tumor-mri.jpg",
          caption: "Preprocessed brain MRI scan (240×240)"
        },
        {
          id: "metrics",
          label: "Training Curve",
          image: "/projects/brain-tumor-metrics.png",
          caption: "Fine-tuned VGG-19: 95.57% Train / 93.55% Test Accuracy"
        }
      ]
    }
  ],

  certifications: [
    {
      id: "cert-excelr-git",
      title: "Git & GitHub Essentials",
      issuer: "ExcelR (30-Hour Live Training)",
      date: "Sep 2026",
      credentialId: "60005/EXCELR/EDL/09092026",
      credentialUrl: null,
      pdf: "/certificates/excelr-git-github.pdf",
      image: "/certificates/excelr-git-github.jpg"
    },
    {
      id: "cert-google-ux",
      title: "Foundations of User Experience (UX) Design",
      issuer: "Google · Coursera",
      date: "Jun 22, 2025",
      credentialUrl: "https://coursera.org/verify/ULLOT1TNAQBU",
      pdf: "/certificates/google-ux-design.pdf",
      image: "/certificates/google-ux-design.jpg"
    },
    {
      id: "cert-cu-predictive-modeling",
      title: "Predictive Modeling and Analytics",
      issuer: "University of Colorado Boulder · Coursera",
      date: "Nov 3, 2026",
      credentialUrl: "https://coursera.org/verify/EHZRNBUCB8LO",
      pdf: "/certificates/predictive-modeling-analytics.pdf",
      image: "/certificates/predictive-modeling-analytics.jpg"
    },
    {
      id: "cert-ibm-cybersecurity",
      title: "Introduction to Cybersecurity Essentials",
      issuer: "IBM · Coursera",
      date: "Oct 27, 2026",
      credentialUrl: "https://coursera.org/verify/CV6JAMH7QIOY",
      pdf: "/certificates/cybersecurity-essentials.pdf",
      image: "/certificates/cybersecurity-essentials.jpg"
    },
    {
      id: "cert-buffalo-blockchain-basics",
      title: "Blockchain Basics",
      issuer: "University at Buffalo (SUNY) · Coursera",
      date: "Nov 3, 2026",
      credentialUrl: "https://coursera.org/verify/T4NJ7AM2C1L3",
      pdf: "/certificates/blockchain-basics.pdf",
      image: "/certificates/blockchain-basics.jpg"
    },
    {
      id: "cert-coursera-photoshop",
      title: "Adobe Photoshop for Beginners: Generative AI Images",
      issuer: "Coursera",
      date: "Jun 22, 2025",
      credentialUrl: "https://coursera.org/verify/5769JBOIEFB0",
      pdf: "/certificates/coursera-photoshop.pdf",
      image: "/certificates/coursera-photoshop.jpg"
    }
  ],

  education: {
    degree: "B.Tech in CSE – Information Technology",
    school: "Mohan Babu University",
    location: "Tirupati, India",
    period: "2024 – 2028",
    cgpa: "8.13 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java)",
      "Database Management Systems",
      "Web Technologies"
    ]
  },

  contact: {
    note: "The best way to reach me is by email. I'm looking for a software development internship or entry-level role where I can build real backend or full-stack software.",
    email: "gopibolligarla3@gmail.com",
    github: "https://github.com/gopiprabhasbolligarla-blip",
    linkedin: "https://www.linkedin.com/in/gopi-prabhas-bolligarla-7546ab38a/"
  }
};
