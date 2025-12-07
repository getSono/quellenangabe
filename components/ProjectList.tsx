'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectMetadata } from "@/lib/mdx";
import Footer from "@/components/Footer";

interface ProjectListProps {
  projects: ProjectMetadata[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-zinc-950 dark:via-slate-900 dark:to-zinc-900 flex flex-col">
      <div className="mx-auto max-w-6xl px-6 py-16 flex-grow">
        <motion.header 
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Quellenangaben
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full mb-6"></div>
          </motion.div>
          <motion.p 
            className="text-xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Sehe die Quellen für Projekte ein, die jemals erstellt wurden.
          </motion.p>
        </motion.header>

        {projects.length === 0 ? (
          <motion.div 
            className="rounded-2xl border border-zinc-200/50 bg-white/50 backdrop-blur-sm p-12 text-center shadow-lg dark:border-zinc-800/50 dark:bg-zinc-900/50"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-zinc-600 dark:text-zinc-400 text-lg">
              Keine Projekte gefunden. Erstelle eine .mdx Datei im{" "}
              <code className="rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-mono dark:bg-zinc-800">
                content/projects
              </code>{" "}
              Ordner.
            </p>
          </motion.div>
        ) : (
          <motion.div 
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Link
                  href={`/project/${project.slug}`}
                  className="block h-full group rounded-2xl border border-zinc-200/50 bg-white/80 backdrop-blur-sm p-8 shadow-md hover:shadow-2xl hover:border-blue-300/50 dark:border-zinc-800/50 dark:bg-zinc-900/80 dark:hover:border-blue-700/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                      {project.title.charAt(0)}
                    </div>
                    <motion.div
                      className="text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-base text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  {project.date && (
                    <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <time>
                        {new Date(project.date).toLocaleDateString('de-DE', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                  )}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
      <Footer />
    </div>
  );
}
