import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Projects() {
  const scrollRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const projects = [
    {
      title: "🚨 Fraud Detection Dashboard",
      description:
        "Real-time fraud monitoring dashboard with rule-based risk scoring, classification and filtering system.",
      // No public demo URL yet: the previous link was a Vercel preview
      // deployment behind SSO login, so only the GitHub link is shown.
      github: "https://github.com/Ashwani895/fraud-detection-dashboard",
    },
    {
      title: "Evana – Event Platform",
      description:
        "Full-stack booking platform with JWT authentication, Razorpay payments, and real-time chat.",
      live: "https://evana-6v92.vercel.app/",
      github: "https://github.com/Ashwani895/evana",
    },
    {
      title: "Cloudbook – Secure Storage",
      description:
        "Encrypted cloud storage with AWS S3 integration and file version control.",
      live: "https://cloudbook-sandy.vercel.app/login",
      github: "https://github.com/Ashwani895/cloudbook",
    },
    {
      title: "AI Crop & Disease Predictor",
      description:
        "ML-based crop disease detection system with 92% accuracy using TensorFlow and IBM Cloud APIs.",
      live: "https://github.com/Ashwani895/aicropdiseasepredictor",
      github: "https://github.com/Ashwani895/aicropdiseasepredictor",
    },
    {
      title: "Pixel-Nudge",
      description:
        "Developed a modern, responsive website for a branding agency based on real client requirements, with optimized UI/UX and performance. The site is live and in production, serving real users.~Freelance Project",
        live: "https://pixelnudge.online",
      
    },
    {
      title: "GenScribe AI",
      description:
        "MERN-based AI SaaS platform with Groq AI, tone control, multi-mode content generation, authentication, and Razorpay integration.",
      live: "https://genscribe-one.vercel.app/",
      github: "https://github.com/Ashwani895/Genscribe",
    },
  ];

  // Duplicate projects for infinite loop illusion
  const extendedProjects = [...projects, ...projects];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      if (!isHovered && !isFocused) {
        container.scrollLeft += 1;

        // Reset scroll for infinite effect
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
    }, 15); // speed control

    return () => clearInterval(interval);
  }, [isHovered, isFocused]);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const amount = 400;
    container.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="relative py-28 bg-gradient-to-b from-[#0b0f1a] to-[#0f172a] text-white overflow-hidden"
    >
      <div className="absolute right-0 top-20 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative">

        {/* Header */}
        <div className="flex items-center justify-between mb-14">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Projects
          </h2>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll projects left"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll projects right"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className="flex gap-8 overflow-x-auto no-scrollbar snap-x"
        >
          {extendedProjects.map((project, index) => {
            const isDuplicate = index >= projects.length;
            return (
            <motion.div
              key={`${project.title}-${index}`}
              aria-hidden={isDuplicate || undefined}
              whileHover={{ scale: 1.05 }}
              className="min-w-[85vw] sm:min-w-[380px] md:min-w-[420px] snap-start p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl shadow-black/30 hover:border-purple-500/40 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                {project.live && project.live !== project.github && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isDuplicate ? -1 : undefined}
                    aria-label={`${project.title} live demo (opens in a new tab)`}
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium shadow-md shadow-purple-500/30 hover:scale-105 transition-all duration-300"
                  >
                    Live Demo
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isDuplicate ? -1 : undefined}
                    aria-label={`${project.title} on GitHub (opens in a new tab)`}
                    className="px-5 py-2 rounded-lg border border-white/20 text-gray-300 text-sm hover:bg-white/5 transition-all duration-300"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Projects;
