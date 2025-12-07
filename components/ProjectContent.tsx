'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ProjectData } from "@/lib/mdx";
import Footer from "@/components/Footer";

interface ProjectContentProps {
  project: ProjectData;
}

// MDX-Komponenten für Styling
const components = {
  h1: (props: any) => (
    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6" {...props} />
  ),
  h2: (props: any) => (
    <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mt-10 mb-5 pb-2 border-b-2 border-blue-500/20" {...props} />
  ),
  h3: (props: any) => (
    <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mt-8 mb-4" {...props} />
  ),
  p: (props: any) => (
    <p className="text-zinc-700 dark:text-zinc-300 mb-4 leading-relaxed text-lg" {...props} />
  ),
  a: (props: any) => (
    <a
      className="text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 underline decoration-2 underline-offset-4 transition-colors font-medium"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  ul: (props: any) => (
    <ul className="space-y-3 mb-6 text-zinc-700 dark:text-zinc-300" {...props} />
  ),
  ol: (props: any) => (
    <ol className="space-y-3 mb-6 text-zinc-700 dark:text-zinc-300" {...props} />
  ),
  li: (props: any) => (
    <li className="flex items-start">
      <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mt-2 mr-3 flex-shrink-0"></span>
      <span className="flex-1">{props.children}</span>
    </li>
  ),
  code: (props: any) => (
    <code className="rounded-lg bg-blue-50 dark:bg-blue-950/30 px-2 py-1 text-sm font-mono border border-blue-200/50 dark:border-blue-800/50" {...props} />
  ),
};

export default function ProjectContent({ project }: ProjectContentProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-zinc-950 dark:via-slate-900 dark:to-zinc-900 flex flex-col">
      <div className="mx-auto max-w-5xl px-6 py-12 flex-grow">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            href="/"
            className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 mb-8 transition-colors group"
          >
            <motion.svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ x: -3 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </motion.svg>
            <span className="font-medium">Zurück zur Übersicht</span>
          </Link>
        </motion.div>

        <motion.header 
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              {project.title}
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6"></div>
          </motion.div>
          {project.description && (
            <motion.p 
              className="text-xl text-zinc-700 dark:text-zinc-300 mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {project.description}
            </motion.p>
          )}
          {project.date && (
            <motion.div 
              className="flex items-center text-sm text-zinc-500 dark:text-zinc-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <time className="font-medium">
                {new Date(project.date).toLocaleDateString('de-DE', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </motion.div>
          )}
        </motion.header>

        <motion.article 
          className="prose prose-zinc dark:prose-invert max-w-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="rounded-2xl border border-zinc-200/50 bg-white/80 backdrop-blur-sm p-10 shadow-xl dark:border-zinc-800/50 dark:bg-zinc-900/80">
            <MDXRemote source={project.content} components={components} />
          </div>
        </motion.article>
      </div>
      <Footer />
    </div>
  );
}
