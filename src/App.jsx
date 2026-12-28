import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Sparkles,
  Mail,
  Download,
  Send,
} from 'lucide-react';
import { Github, Linkedin } from 'lucide-brands';

const projects = [
  // AI & MACHINE LEARNING
  {
    number: '01',
    filterCategory: 'AI & Machine Learning',
    category: 'NATURAL LANGUAGE PROCESSING',
    title: 'Customer Satisfaction Analysis',
    description:
      'An NLP-based solution combining zero-shot classification and Large Language Models to analyze customer feedback, identify opinions and generate criterion-based summaries.',
    contribution:
      'Developed an AI-powered customer feedback analysis module during my internship, combining BART-MNLI and Qwen2.5 and integrating it into an existing application.',
    technologies: [
      'Python',
      'BART-MNLI',
      'Qwen2.5',
      'FastAPI',
      'MySQL',
      'React',
    ],
    type: 'Professional Internship',
    accent: 'from-violet-600/30 to-blue-600/10',
    symbol: 'NLP',
    
  },
  {
    number: '02',
    filterCategory: 'AI & Machine Learning',
    category: 'GENERATIVE AI · RAG',
    title: 'RAG Document Chatbot',
    description:
      'A Retrieval-Augmented Generation system that processes PDF documents, retrieves relevant information using vector embeddings and FAISS, and generates grounded answers with source citations.',
    technologies: ['Python', 'FAISS', 'Embeddings', 'LLM', 'Streamlit'],
    type: 'Personal Project',
    accent: 'from-blue-600/30 to-cyan-600/10',
    symbol: 'RAG',
  },
  {
    number: '03',
    filterCategory: 'AI & Machine Learning',
    category: 'MACHINE LEARNING',
    title: 'Customer Churn Prediction',
    description:
      'A supervised machine learning project for predicting customer churn, involving data preprocessing, class imbalance handling, model comparison and explainability using SHAP.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'SHAP', 'Streamlit'],
    type: 'Data Science Project',
    accent: 'from-fuchsia-600/30 to-violet-600/10',
    symbol: 'ML',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/NassiraSgr/Customer-Churn-Prediction-ML-Project',
      },
    ],
  },
  {
    number: '04',
    filterCategory: 'AI & Machine Learning',
    category: 'COMPUTER VISION',
    title: 'Facial Recognition Attendance System',
    description:
      'A computer vision project combining face detection, DeepFace embeddings and SVM classification to support an automated attendance management workflow.',
    technologies: ['Python', 'DeepFace', 'SVM', 'OpenCV'],
    type: 'Academic Project',
    accent: 'from-indigo-600/30 to-purple-600/10',
    symbol: 'CV',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/NassiraSgr/attendance-system-in-real-time-using-face-recognition',
      },
    ],
  },
  {
    number: '05',
    filterCategory: 'AI & Machine Learning',
    category: 'GRAPH NEURAL NETWORKS',
    title: 'Image Compression Using GNNs',
    description:
      'An image compression project based on Graph Neural Networks (GNNs).',
    technologies: ['Graph Neural Networks', 'Image Processing'],
    type: 'Academic Project',
    accent: 'from-cyan-600/30 to-blue-600/10',
    symbol: 'GNN',
  },

  // WEB DEVELOPMENT
  {
    number: '06',
    filterCategory: 'Web Development',
    category: 'FULL-STACK DEVELOPMENT',
    title: 'TaskMe – Task Management Platform',
    description:
      'A task management platform designed to organize work, track progress and support productivity through a structured workflow.',
    contribution: 'Collaborated on both frontend and backend development.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT',
    ],
    type: 'Collaborative Project',
    accent: 'from-emerald-600/30 to-cyan-600/10',
    symbol: 'TASK',
    links: [
      {
        label: 'Frontend',
        url: 'https://github.com/NassiraSgr/taskme-frontend',
      },
      {
        label: 'Backend',
        url: 'https://github.com/NassiraSgr/taskme-backend',
      },
    ],
  },
  {
    number: '07',
    filterCategory: 'Web Development',
    category: 'REAL ESTATE PLATFORM',
    title: 'ImmoDiva – Rental Platform',
    description:
      'A collaborative web development project for an apartment rental platform.',
    contribution: 'Collaborated on both frontend and backend development.',
    technologies: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
    ],
    type: 'Collaborative Project',
    accent: 'from-amber-600/30 to-orange-600/10',
    symbol: 'IMMO',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/larhzal/ImmoDiva',
      },
    ],
  },
  {
    number: '08',
    filterCategory: 'Web Development',
    category: 'E-LEARNING · WEB APPLICATION',
    title: 'Culture Digitale – E-Learning Platform',
    description:
      'A web-based learning platform featuring course access, interactive quizzes, student progress tracking, administration tools and a Rasa-based chatbot.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Python', 'Rasa'],
    type: 'Academic Project',
    accent: 'from-pink-600/30 to-violet-600/10',
    symbol: 'EDU',
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/NassiraSgr/E-Learning-Platforme',
      },
    ],
  },

  // BLOCKCHAIN
  {
    number: '09',
    filterCategory: 'Blockchain',
    category: 'BLOCKCHAIN TECHNOLOGY',
    title: 'Blockchain-Based Voting System',
    description:
      'A voting system project exploring the use of blockchain technology.',
    technologies: ['Blockchain'],
    type: 'Academic Project',
    accent: 'from-orange-600/30 to-rose-600/10',
    symbol: 'WEB3',
  },
];

const skillGroups = [
  {
    number: '01',
    title: 'AI & Machine Learning',
    description:
      'Building intelligent systems through machine learning and AI techniques.',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'LLMs',
      'RAG',
      'FAISS',
      'SHAP',
    ],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/NassiraSgr/fst-assistant-rag',

      },
    ],
  },
  {
    number: '02',
    title: 'Programming & Data',
    description:
      'Programming languages and tools for data processing and analysis.',
    skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'JavaScript', 'PHP'],
  },
  {
    number: '03',
    title: 'AI Engineering & Backend',
    description: 'Integrating AI models into applications and building APIs.',
    skills: ['FastAPI', 'REST APIs', 'MySQL', 'PostgreSQL', 'Laravel'],
  },
  {
    number: '04',
    title: 'Application Development',
    description:
      'Building interfaces to interact with intelligent applications.',
    skills: ['React', 'Streamlit', 'HTML', 'CSS'],
  },
  {
    number: '05',
    title: 'Tools & Platforms',
    description:
      'Tools used throughout my AI and software development projects.',
    skills: ['Git', 'GitHub', 'Docker', 'Linux', 'Google Colab', 'Postman'],
  },
];
  const filters = [
    'All Projects',
    'AI & Machine Learning',
    'Web Development',
    'Blockchain',
  ];



function App() {

  const [activeFilter, setActiveFilter] = useState('All Projects');


  const filteredProjects =
    activeFilter === 'All Projects'
      ? projects
      : projects.filter((project) => project.filterCategory === activeFilter);
  return (
    <main
      id="home"
      className="min-h-screen overflow-hidden bg-[#09090f] text-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />
        <div className="absolute -right-40 top-60 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <a href="#home" className="text-xl font-bold tracking-tight">
          NS<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-gray-400 md:flex">
          <a href="#home" className="transition hover:text-white">
            Home
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-white">
            Experience
          </a>
          <a href="#skills" className="transition hover:text-white">
            Skills
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:border-violet-400 hover:bg-violet-500/10"
        >
          Let's talk <ArrowUpRight className="ml-1 inline" size={15} />
        </a>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid min-h-[80vh] max-w-7xl items-center gap-16 px-6 py-16 lg:grid-cols-2 lg:px-12">
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={15} />
            <span>AI & Machine Learning Engineering Student</span>
          </div>

          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-gray-500">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
            Nassira
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              SOGHAR.
            </span>
          </h1>

          <h2 className="mt-8 max-w-xl text-xl font-medium leading-relaxed text-gray-200 sm:text-2xl">
            Aspiring AI Engineer specializing in
            <span className="text-violet-400"> Machine Learning</span>, NLP and
            intelligent systems.
          </h2>

          <p className="mt-5 max-w-lg text-base leading-8 text-gray-400">
            Third-year engineering student passionate about Artificial
            Intelligence, Machine Learning, Natural Language Processing and
            Computer Vision. I develop intelligent solutions that transform data
            into meaningful insights and solve real-world problems.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group rounded-full bg-violet-500 px-7 py-4 font-medium transition hover:bg-violet-400"
            >
              Explore my AI Projects
              <ArrowDownRight
                className="ml-2 inline transition group-hover:translate-x-1 group-hover:translate-y-1"
                size={18}
              />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-4 font-medium text-gray-300 transition hover:border-white hover:text-white"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-gray-500">
            <a
              href="https://github.com/NassiraSgr/"
              aria-label="GitHub"
              className="transition hover:text-white"
            >
              {/* <GitHub size={20} /> */}
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/nassira-soghar-596363295/"
              aria-label="LinkedIn"
              className="transition hover:text-white"
            >
              <Linkedin size={20} />
            </a>
            <span className="h-5 w-px bg-white/20" />
            <span className="text-xs tracking-wide">Based in Morocco</span>
          </div>
        </motion.div>

        {/* Right side: visual identity */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-lg items-center justify-center"
        >
          <div className="absolute h-80 w-80 rounded-full border border-violet-400/20 sm:h-96 sm:w-96" />
          <div className="absolute h-64 w-64 rounded-full border border-blue-400/20 sm:h-80 sm:w-80" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
            className="absolute h-[26rem] w-[26rem] rounded-full border border-dashed border-violet-400/20"
          />

          <div className="relative flex h-64 w-64 flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-violet-900/30 backdrop-blur-xl sm:h-72 sm:w-72">
            <div className="mb-5 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 p-5 shadow-lg shadow-violet-500/30">
              <BrainCircuit size={55} />
            </div>

            <h3 className="text-3xl font-bold tracking-tight">AI × Code</h3>
            <p className="mt-2 text-sm text-gray-400">
              Ideas into intelligent systems
            </p>

            <div className="absolute -right-8 top-8 rounded-xl border border-white/10 bg-[#171522] p-3 shadow-xl">
              <Code2 className="text-violet-400" size={24} />
            </div>

            <div className="absolute -bottom-5 -left-8 rounded-xl border border-white/10 bg-[#171522] px-4 py-3 shadow-xl">
              <span className="text-sm font-medium text-blue-300">
                Keep building ✦
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* About Me */}
      <section
        id="about"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-violet-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            More than just
            <span className="text-violet-400"> code.</span>
          </h2>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {/* Introduction */}
            <div>
              <h3 className="mb-5 text-2xl font-semibold">Who am I?</h3>

              <p className="text-base leading-8 text-gray-400">
                I'm a third-year engineering student specializing in Software
                Engineering and Artificial Intelligence at the Faculty of
                Sciences and Techniques of Errachidia, Morocco.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-400">
                My main interests are Artificial Intelligence, Machine Learning,
                Natural Language Processing, Large Language Models and Computer
                Vision. I enjoy exploring AI techniques, experimenting with
                models and building intelligent systems.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-400">
                Through my academic and professional projects, I have gained
                practical experience in developing AI-powered solutions, from
                data processing and model experimentation to integrating AI
                models into functional applications.
              </p>

              <div className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-400/[0.06] p-6">
                <p className="text-sm font-medium text-violet-300">
                  CURRENT GOAL
                </p>

                <p className="mt-3 text-lg leading-7 text-gray-200">
                  Seeking a 6-month PFE internship starting in February 2027,
                  focused on Artificial Intelligence, Machine Learning, NLP or
                  Data Science.
                </p>
              </div>
            </div>

            {/* Areas of interest */}
            <div>
              <h3 className="mb-5 text-2xl font-semibold">
                What I'm interested in
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40">
                  <BrainCircuit className="mb-5 text-violet-400" size={30} />
                  <h4 className="font-semibold">Machine Learning</h4>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Data analysis, predictive models and intelligent systems.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40">
                  <Sparkles className="mb-5 text-violet-400" size={30} />
                  <h4 className="font-semibold">NLP & LLMs</h4>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Text processing, language models and RAG applications.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40">
                  <BrainCircuit className="mb-5 text-violet-400" size={30} />
                  <h4 className="font-semibold">Data Science</h4>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Data preprocessing, exploratory analysis, predictive
                    modeling and model evaluation.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40">
                  <ArrowUpRight className="mb-5 text-violet-400" size={30} />
                  <h4 className="font-semibold">Computer Vision</h4>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Exploring visual data and image recognition systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-violet-400">
            My journey
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Experience & <span className="text-violet-400">Education.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            My academic background and professional experiences have shaped my
            journey in software engineering and artificial intelligence.
          </p>

          <div className="mt-16 grid gap-16 lg:grid-cols-2">
            {/* Professional Experience */}
            <div>
              <h3 className="mb-10 flex items-center gap-3 text-2xl font-semibold">
                <span className="rounded-xl bg-violet-500/10 p-3">
                  <BrainCircuit className="text-violet-400" size={23} />
                </span>
                Experience
              </h3>

              <div className="relative ml-3 border-l border-violet-400/30 pl-8">
                {/* Tanger Alliance */}
                <div className="relative pb-12">
                  <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-violet-400 bg-[#09090f]" />

                  <p className="text-sm font-medium text-violet-300">
                    July 2026 – September 2026
                  </p>

                  <h4 className="mt-3 text-xl font-semibold">
                    AI Engineering Intern
                  </h4>

                  <p className="mt-1 text-gray-400">
                    Tanger Alliance · Morocco
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    Developed an AI-powered customer feedback analysis module
                    using a hybrid NLP pipeline combining BART-MNLI for
                    zero-shot classification and Qwen2.5 for generating
                    criterion-based summaries. Integrated the pipeline into an
                    existing customer satisfaction application.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      'Python',
                      'BART-MNLI',
                      'Qwen2.5',
                      'FastAPI',
                      'MySQL',
                      'React',
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Province of Figuig */}
                <div className="relative">
                  <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-violet-400/60 bg-[#09090f]" />

                  <p className="text-sm font-medium text-violet-300">
                    July 2025 – August 2025
                  </p>

                  <h4 className="mt-3 text-xl font-semibold">
                    Software Developer Intern
                  </h4>

                  <p className="mt-1 text-gray-400">
                    Province of Figuig · Morocco
                  </p>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    Developed a data management application for electoral
                    information, using a web-based architecture to organize and
                    manage data.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {['Laravel', 'PHP', 'MySQL'].map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div id="education">
              <h3 className="mb-10 flex items-center gap-3 text-2xl font-semibold">
                <span className="rounded-xl bg-blue-500/10 p-3">
                  <BrainCircuit className="text-blue-400" size={23} />
                </span>
                Education
              </h3>

              <div className="relative ml-3 border-l border-blue-400/30 pl-8">
                <div className="relative pb-10">
                  <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-blue-400 bg-[#09090f]" />

                  <p className="text-sm font-medium text-blue-300">
                    2024 – 2027
                  </p>

                  <h4 className="mt-3 text-xl font-semibold">
                    Engineering Degree
                  </h4>

                  <p className="mt-1 text-gray-400">
                    Software Engineering & Artificial Intelligence
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Faculty of Sciences and Techniques of Errachidia
                  </p>
                </div>

                <div className="relative pb-10">
                  <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-blue-400/70 bg-[#09090f]" />

                  <p className="text-sm font-medium text-blue-300">
                    2023 – 2024
                  </p>

                  <h4 className="mt-3 text-xl font-semibold">
                    Bachelor's Degree
                  </h4>

                  <p className="mt-1 text-gray-400">Software Engineering</p>

                  <p className="mt-2 text-sm text-gray-500">
                    Faculty of Sciences and Techniques of Errachidia
                  </p>
                </div>

                <div className="relative pb-10">
                  <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-blue-400/70 bg-[#09090f]" />

                  <p className="text-sm font-medium text-blue-300">
                    2021 – 2023
                  </p>

                  <h4 className="mt-3 text-xl font-semibold">DEUST – MIP</h4>

                  <p className="mt-1 text-gray-400">
                    Mathematics, Computer Science and Physics
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    Faculty of Sciences and Techniques of Errachidia
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-blue-400/60 bg-[#09090f]" />

                  <p className="text-sm font-medium text-blue-300">2021</p>

                  <h4 className="mt-3 text-xl font-semibold">
                    High School Diploma
                  </h4>

                  <p className="mt-1 text-gray-400">
                    Physical Sciences · French Option
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Technical Skills */}
      <section
        id="skills"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-violet-400">
            My technical toolkit
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Skills & <span className="text-violet-400">Technologies.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-gray-400">
            Technologies and tools I have explored and used throughout my
            academic and professional projects.
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <motion.div
                key={group.number}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl border border-white/10 bg-white/[0.025] p-7 transition hover:border-violet-400/30"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-sm font-medium tracking-widest text-violet-400">
                    {group.number}
                  </span>

                  <span className="h-px flex-1 mx-4 bg-white/10" />

                  <Code2 size={20} className="text-gray-500" />
                </div>

                <h3 className="text-xl font-semibold">{group.title}</h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300 transition hover:border-violet-400/40 hover:text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-violet-400">
                Selected work
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Projects & <span className="text-violet-400">Experiments.</span>
              </h2>
              
              <div className="mb-10 flex flex-wrap gap-3 mt-5">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                      activeFilter === filter
                        ? 'border-violet-400 bg-violet-500 text-white shadow-lg shadow-violet-500/20'
                        : 'border-white/10 bg-white/[0.03] text-gray-400 hover:border-violet-400/40 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <p className="mt-5 max-w-xl leading-7 text-gray-400">
                A selection of projects where I explore AI, machine learning and
                software engineering to solve practical problems.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {filteredProjects.length} projects
            </span>
          </div>

          <div
            className={`grid gap-7 ${
              filteredProjects.length === 1
                ? 'grid-cols-1 max-w-2xl mx-auto'
                : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {filteredProjects.map((project) => (
              <motion.article
                key={project.number}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.25 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025]"
              >
                {/* Project visual */}
                <div
                  className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

                  <div className="absolute left-6 top-6 text-xs tracking-[0.25em] text-gray-300/70">
                    PROJECT / {project.number}
                  </div>

                  <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-white/20 bg-black/20 backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {project.symbol}
                    </span>
                  </div>

                  <div className="absolute bottom-5 right-6 text-xs text-gray-300/70">
                    {project.category}
                  </div>
                </div>

                {/* Project information */}
                <div className="p-7">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs text-violet-300">
                      {project.type}
                    </span>

                    <span className="text-xs text-gray-500">
                      {project.number} / 09
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold transition group-hover:text-violet-300 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  {project.contribution && (
                    <div className="mt-4 border-l-2 border-violet-400/50 pl-3">
                      <p className="text-xs font-medium text-violet-300">
                        My Contribution
                      </p>
                      <p className="mt-1 text-sm leading-6 text-gray-400">
                        {project.contribution}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.links?.length > 0 && (
                    <div className="mt-7 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-400/10 px-4 py-2.5 text-sm text-violet-300 transition duration-300 hover:border-violet-400 hover:bg-violet-400/20 hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight size={16} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden px-6 py-28">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-violet-950/10 to-transparent" />

        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center md:p-16"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
              <Sparkles size={15} />
              Open to opportunities
            </span>

            <h2 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
              Let's build something
              <span className="block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                intelligent together.
              </span>
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-gray-400">
              I am currently seeking a 6-month end-of-studies internship (PFE)
              starting in February 2027, where I can contribute to Artificial
              Intelligence, Machine Learning, NLP or Data Science projects and
              further develop my AI engineering skills.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nassirasog@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-violet-500 px-7 py-4 font-semibold text-white transition hover:bg-violet-400"
            >
              <Mail size={18} />
              Get in touch
              <ArrowUpRight size={18} />
            </a>
            <a
              href="/CV_Nassira_SOGHAR.pdf"
              download="CV_Nassira_SOGHAR.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:border-violet-400 hover:bg-violet-500/10"
            >
              <Download size={18} />
              Download my CV
            </a>

            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <a
                href="https://www.linkedin.com/in/nassira-soghar-596363295/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-gray-300 transition hover:border-violet-400 hover:text-white"
              >
                <Linkedin size={17} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://github.com/NassiraSgr"
                className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-gray-300 transition hover:border-violet-400 hover:text-white"
              >
                <Github size={17} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Nassira SOGHAR. All rights reserved.
          </p>
          <a href="#home" className="transition hover:text-violet-400">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
