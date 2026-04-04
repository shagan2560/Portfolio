import React from "react";
import profileImg from "../assets/profile.jpeg";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  User,
  Globe,
  ChevronRight,
  Server,
  LayoutDashboard,
} from "lucide-react";

const Card = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const CardContent = ({ children, className = "" }) => (
  <div className={className}>{children}</div>
);

const Button = ({ children, className = "", ...props }) => (
  <button className={className} {...props}>
    {children}
  </button>
);

const skills = [
  "JavaScript",
  "React.js",
  "HTML",
  "CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git & GitHub",
  "Figma",
  "Render",
  "Vercel",
  "Problem Solving",
  "Teamwork",
  "Tailwind",
];

const projects = [
  {
    title: "Task Manager",
    icon: LayoutDashboard,
    description:
      "Built a full-stack MERN task manager with secure JWT authentication, task CRUD operations, and smooth frontend-backend communication.",
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT", "Axios"],
    href: "https://task-manager-frontend-nu-lilac.vercel.app",
  },

  {
    title: "SE Laptop Website",
    icon: Globe,
    description:
      "Created a full-stack Laptop website with React on the frontend and Node.js with Express on the backend, including RESTful APIs for dynamic content rendering.",
    stack: ["React", "Node.js", "Express", "REST API"],
    href: "https://selaptop.vercel.app",
  },

];

const experience = [
  {
    company: "Cyber Core Technologies",
    role: "Frontend Developer Intern",
    period: "Feb 2025 - July 2025",
    details:
      "Completed a 6-month internship focused on frontend development and responsive web page building.",
  },
  {
    company: "Kbizsoft Solutions Pvt. Ltd",
    role: "MERN Stack Training",
    period: "Feb 2026 - March 2026",
    details:
      "Completed MERN stack training with emphasis on full-stack web application development.",
  },
];

const education = [
  {
    title: "Bachelor in Computer Science and Engineering",
    place: "Rimt University",
  },
  {
    title: "High School",
    place: "Divine Light International School",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: "easeOut",
    },
  }),
};

const sectionTitle = (icon, title, subtitle) => {
  const Icon = icon;
  return (
    <div className="mb-10">
      <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
        <Icon className="h-4 w-4 text-cyan-400" />
        <span>{title}</span>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-slate-400">{subtitle}</p>
    </div>
  );
};

export default function ShagandeepPortfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-400/30 selection:text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-0 top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <h1 className="text-lg font-semibold tracking-[0.2em] text-white">
              SHAGANDEEP
            </h1>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Portfolio
            </p>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-400">
              About
            </a>
            <a href="#skills" className="transition hover:text-cyan-400">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-cyan-400">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-cyan-400">
              Training
            </a>
            <a href="#contact" className="transition hover:text-cyan-400">
              Contact
            </a>
          </nav>

          <Button className="rounded-full bg-cyan-500 px-5 py-2 text-slate-950 transition hover:bg-cyan-400">
            <a href="#contact">Hire Me</a>
          </Button>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <motion.div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Server className="h-4 w-4" />
              Aspiring Frontend+backend Developer
            </motion.div>

            <motion.h2
              className="text-4xl font-black leading-tight tracking-tight text-white md:text-6xl"
              custom={1}
              initial="hidden"
              animate="show"
              variants={fadeUp}
            >
              Building modern,
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                scalable web experiences.
              </span>
            </motion.h2>

            <motion.p
              className="mt-6 max-w-2xl text-lg leading-8 text-slate-300"
              custom={2}
              initial="hidden"
              animate="show"
              variants={fadeUp}
            >
              I am Shagandeep Singh, a developer focused on MERN stack
              applications with a strong base in HTML, CSS, JavaScript, and
              React. I enjoy building responsive interfaces and growing deeper
              in backend development with Node.js, Express.js, and MongoDB.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              custom={3}
              initial="hidden"
              animate="show"
              variants={fadeUp}
            >
              <Button className="rounded-full bg-white px-6 py-3 text-slate-950 transition hover:bg-slate-200">
                <a href="#projects" className="inline-flex items-center gap-2">
                  View Projects <ChevronRight className="h-4 w-4" />
                </a>
              </Button>

              <Button className="rounded-full border border-white/20 bg-transparent px-6 py-3 text-white transition hover:bg-white/10">
                <a href="#contact">Contact Me</a>
              </Button>
            </motion.div>

            <motion.div
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
              custom={4}
              initial="hidden"
              animate="show"
              variants={fadeUp}
            >
              {[
                ["2+", "Projects Built"],
                ["6 Months", "Internship Experience"],
                ["MERN", "Core Focus"],
              ].map(([value, label]) => (
                <Card
                  key={label}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
                >
                  <CardContent className="p-5">
                    <p className="text-2xl font-bold text-white">{value}</p>
                    <p className="mt-1 text-sm text-slate-400">{label}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 opacity-60 blur-xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-2xl">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 blur opacity-60"></div>

                    <img
                      src={profileImg}
                      alt="Shagandeep"
                      className="relative h-24 w-24 rounded-3xl border-2 border-white object-cover shadow-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Shagandeep Singh
                    </h3>

                    <p className="text-sm text-cyan-400">
                      Frontend + MERN Development
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    { icon: Mail, text: "shagandeepsandhu7@gmail.com" },
                    { icon: Phone, text: "+91 6239808754" },
                    { icon: MapPin, text: "Village Talania, Fatehgarh Sahib" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.text}
                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                      >
                        <div className="rounded-xl bg-cyan-400/10 p-2 text-cyan-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm text-slate-300">
                          {item.text}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                    Main Focus
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {[
                      "Responsive UI",
                      "JWT Auth",
                      "REST APIs",
                      "MongoDB",
                      "React Apps",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          {sectionTitle(
            User,
            "About Me",
            "A quick introduction to my background, strengths, and development path."
          )}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]"
          >
            <Card className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="p-8">
                <p className="text-lg leading-8 text-slate-300">
                  I am an frontend + backend developer with practical experience
                  in MERN stack development and frontend work. My foundation
                  includes HTML, CSS, JavaScript, and React.js, and I am
                  continuously strengthening my backend skills in Node.js,
                  Express.js, and MongoDB. I like creating clean, responsive,
                  and user-friendly web applications that balance design and
                  functionality.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-xl">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-white">
                  What I bring
                </h3>
                <div className="mt-5 space-y-4 text-slate-300">
                  <div className="flex items-start gap-3">
                    <ChevronRight className="mt-1 h-4 w-4 text-cyan-400" />
                    <p>
                      Responsive frontend development with React and
                      Tailwind-friendly UI thinking.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ChevronRight className="mt-1 h-4 w-4 text-cyan-400" />
                    <p>
                      Backend learning path focused on APIs, authentication, and
                      database-driven apps.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <ChevronRight className="mt-1 h-4 w-4 text-cyan-400" />
                    <p>
                      Problem solving, teamwork, and consistent learning through
                      projects and training.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          {sectionTitle(
            Code2,
            "Skills & Tools",
            "Technologies and strengths I use to build professional web experiences."
          )}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-slate-200 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10"
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section
          id="projects"
          className="mx-auto max-w-7xl px-6 py-16 lg:px-8"
        >
          {sectionTitle(
            Briefcase,
            "Featured Projects",
            "Projects that reflect my MERN stack training, frontend experience, and practical development skills."
          )}

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = project.icon;

              const projectCard = (
                <Card className="group h-full rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-2xl cursor-pointer">
                  <CardContent className="p-7">
                    <div className="flex items-center justify-between">
                      <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      <ExternalLink className="h-5 w-5 text-slate-500 transition group-hover:text-cyan-400" />
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-4 leading-7 text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );

              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="h-full"
                >
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block h-full"
                    >
                      {projectCard}
                    </a>
                  ) : (
                    projectCard
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>

        <section
          id="experience"
          className="mx-auto max-w-7xl px-6 py-16 lg:px-8"
        >
          {sectionTitle(
            Briefcase,
            "Training",
            "My internship and training journey that shaped my practical web development foundation."
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            {experience.map((item, index) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Card className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <CardContent className="p-8">
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-400">
                      {item.period}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      {item.company}
                    </h3>
                    <p className="mt-2 text-lg text-slate-300">{item.role}</p>
                    <p className="mt-4 leading-7 text-slate-400">
                      {item.details}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section
          id="education"
          className="mx-auto max-w-7xl px-6 py-16 lg:px-8"
        >
          {sectionTitle(
            GraduationCap,
            "Education",
            "Academic background supporting my path into software and web development."
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {education.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <Card className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-slate-400">{item.place}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-indigo-500/10"
          >
            <div className="grid gap-8 px-8 py-10 md:px-12 md:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                  Let’s Connect
                </p>
                <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
                  Ready to build something impactful together?
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                  I am open to opportunities where I can grow as a developer,
                  contribute to real projects, and create modern web
                  applications with strong user experience and clean backend
                  structure.
                </p>
              </div>

              <div className="space-y-4 rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
                <a
                  href="mailto:shagandeepsandhu7@gmail.com"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  <Mail className="h-5 w-5 text-cyan-400" />
                  <span className="text-slate-200">
                    shagandeepsandhu7@gmail.com
                  </span>
                </a>

                <a
                  href="tel:+916239808754"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  <Phone className="h-5 w-5 text-cyan-400" />
                  <span className="text-slate-200">+91 6239808754</span>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <MapPin className="h-5 w-5 text-cyan-400" />
                  <span className="text-slate-200">
                    Village Talania, Fatehgarh Sahib
                  </span>
                </div>

                <a
                  href="https://github.com/shagan2560"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  <Globe className="h-5 w-5 text-cyan-400" />
                  <span className="text-slate-200">
                    github.com/shagan2560
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}