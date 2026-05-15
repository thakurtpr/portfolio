'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Server, Shield, Activity, Code, Globe, Mail, User } from 'lucide-react';

interface UIProps {
  showBio: boolean;
  onCloseBio: () => void;
  onViewProjects: () => void;
  onContactMe: () => void;
  showProjects: boolean;
  onCloseProjects: () => void;
  showContact: boolean;
  onCloseContact: () => void;
}

export default function UI({
  showBio,
  onCloseBio,
  onViewProjects,
  onContactMe,
  showProjects,
  onCloseProjects,
  showContact,
  onCloseContact,
}: UIProps) {
  const projects = [
    {
      title: 'Distributed Systems',
      description: 'Scalable microservices architecture with service mesh',
      tech: 'Go, gRPC, Kubernetes, Istio',
      github: 'https://github.com/thakur-dev',
    },
    {
      title: 'Real-time Analytics',
      description: 'High-throughput event processing pipeline',
      tech: 'Rust, Kafka, ClickHouse, Redis',
      github: 'https://github.com/thakur-dev',
    },
    {
      title: 'Infrastructure Automation',
      description: 'GitOps-driven Kubernetes platform with custom operators',
      tech: 'Go, Terraform, ArgoCD, Prometheus',
      github: 'https://github.com/thakur-dev',
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
      <AnimatePresence>
        {showBio && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="pointer-events-auto relative w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-500/30 bg-black/60 p-8 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.1)]"
          >
            <button
              onClick={onCloseBio}
              aria-label="Close bio"
              className="absolute right-4 top-4 rounded-full p-2 text-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Thakur</h2>
              <p className="text-cyan-400 font-medium">Senior Software Engineer</p>
            </div>

            <div className="space-y-4 text-slate-300">
              <p className="leading-relaxed">
                Building high-performance systems and distributed architectures. From trading bots to multi-agent LLM orchestrators, I tackle complex engineering challenges across the full stack.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                  <Server className="text-cyan-400" size={20} />
                  <span className="text-sm font-medium">Go & Rust</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                  <Shield className="text-cyan-400" size={20} />
                  <span className="text-sm font-medium">Kubernetes</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                  <Activity className="text-cyan-400" size={20} />
                  <span className="text-sm font-medium">TypeScript</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                  <Code className="text-cyan-400" size={20} />
                  <span className="text-sm font-medium">React & Node</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={onViewProjects}
                className="flex-1 py-2.5 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-colors"
              >
                View Projects
              </button>
              <button
                onClick={onContactMe}
                className="flex-1 py-2.5 rounded-lg border border-cyan-500/50 text-cyan-400 font-semibold hover:bg-cyan-500/10 transition-colors"
              >
                Contact Me
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-6 border-t border-cyan-500/20 pt-6">
              <a
                href="https://github.com/thakur-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400/60 hover:text-cyan-400 transition-colors"
                aria-label="GitHub"
              >
                <Globe size={20} />
              </a>
              <a
                href="https://linkedin.com/in/thakur-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400/60 hover:text-cyan-400 transition-colors"
                aria-label="LinkedIn"
              >
                <User size={20} />
              </a>
              <a
                href="mailto:thakur@thakur.dev"
                className="text-cyan-400/60 hover:text-cyan-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        )}

        {showProjects && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="pointer-events-auto absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-black/80 backdrop-blur-xl border-l border-cyan-500/30 p-8"
          >
            <button
              onClick={onCloseProjects}
              aria-label="Close projects"
              className="absolute right-4 top-4 rounded-full p-2 text-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-bold text-white mb-6">Featured Projects</h2>

            <div className="space-y-6">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4"
                >
                  <h3 className="text-lg font-semibold text-cyan-400">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{project.description}</p>
                  <p className="mt-2 text-xs text-cyan-400/60">{project.tech}</p>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                  >
                    View on GitHub
                    <Globe size={14} />
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {showContact && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-cyan-500/30 bg-black/60 p-8 backdrop-blur-xl"
          >
            <button
              onClick={onCloseContact}
              aria-label="Close contact"
              className="absolute right-4 top-4 rounded-full p-2 text-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>

            <div className="space-y-4">
              <a
                href="https://github.com/thakur-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
              >
                <Globe size={24} className="text-cyan-400" />
                <span>github.com/thakur-dev</span>
              </a>
              <a
                href="https://linkedin.com/in/thakur-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
              >
                <User size={24} className="text-cyan-400" />
                <span>linkedin.com/in/thakur-dev</span>
              </a>
              <a
                href="mailto:thakur@thakur.dev"
                className="flex items-center gap-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
              >
                <Mail size={24} className="text-cyan-400" />
                <span>thakur@thakur.dev</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HUD Elements */}
      <div className="absolute top-8 left-8">
        <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Thakur <span className="text-cyan-400">Dev</span></h1>
        <p className="text-cyan-400/60 text-sm mt-1 font-mono">SYS.STATUS: ONLINE</p>
      </div>

      <div className="absolute bottom-8 right-8 text-right font-mono text-xs text-cyan-400/40">
        <p>INTERACT WITH CORE FOR BIO</p>
        <p>SELECT TERMINALS FOR DETAILS</p>
      </div>
    </div>
  );
}
