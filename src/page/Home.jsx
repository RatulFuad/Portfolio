import React, { Suspense, useRef } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";

// ---------- 3D Animated Component ----------
function AnimatedOrb() {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.3;
    ref.current.rotation.x += delta * 0.12;
    // slight bobbing
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
  });
  return (
    <group ref={ref}>
      <mesh castShadow position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.2, 4]} />
        <meshStandardMaterial
          metalness={0.6}
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>
      {/* inner glow */}
      <mesh scale={[1.4, 1.4, 1.4]}>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshStandardMaterial transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

// ---------- Section Components ----------
const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`py-16 sm:py-24 ${className}`}>
    {" "}
    {children}{" "}
  </section>
);

export default function Portfolio() {
  const projects = [
    {
      title: "Realtime Chat App",
      desc: "MERN + Socket.io chat with rooms, typing indicators, and media upload.",
      repo: "https://github.com/your-username/realtime-chat",
      live: "https://chat.yoursite.com",
      tags: ["React", "Node", "Socket.io", "MongoDB"],
    },
    {
      title: "E-commerce (Stripe)",
      desc: "Full-stack store with payments, admin panel, and SSR product pages.",
      repo: "https://github.com/your-username/mern-store",
      live: "https://store.yoursite.com",
      tags: ["React", "Express", "Stripe", "MongoDB"],
    },
  ];

  const skills = [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Tailwind CSS",
    "DaisyUI",
    "Framer Motion",
    "Three.js",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030617] via-[#071033] to-[#071030] text-slate-100">
      {/* NAV */}
      <nav className="fixed w-full z-50 top-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="text-xl font-semibold">
            Ratul<span className="text-primary">.</span>
          </div>
          <div className="hidden md:flex gap-4 items-center">
            <a href="#about" className="btn btn-ghost btn-sm">
              About
            </a>
            <a href="#projects" className="btn btn-ghost btn-sm">
              Projects
            </a>
            <a href="#contact" className="btn btn-ghost btn-sm">
              Contact
            </a>
            <a href="/resume.pdf" className="btn btn-primary btn-sm">
              Resume
            </a>
          </div>
          <div className="md:hidden">
            <label htmlFor="my-drawer" className="btn btn-square btn-ghost">
              ☰
            </label>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="pt-28">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-sm text-primary">MERN STACK DEVELOPER</p>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              I build fast, scalable web apps with React & Node.
            </h1>
            <p className="text-slate-300 max-w-xl">
              I craft modern single-page experiences using React, Tailwind,
              DaisyUI and bring them to life with 3D motion when needed.
              Currently available for freelance and full-time opportunities.
            </p>
            <div className="flex gap-3">
              <a href="#contact" className="btn btn-primary">
                Hire Me
              </a>
              <a href="#projects" className="btn btn-ghost">
                See Projects
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {skills.slice(0, 6).map((s, i) => (
                <div key={i} className="badge badge-outline">
                  {s}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full h-80 md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-[#08102a]/40 to-[#0b1938]/20 border border-white/5 shadow-2xl"
          >
            <Canvas shadows camera={{ position: [0, 0, 4], fov: 50 }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[5, 5, 5]} intensity={0.8} />
              <Suspense fallback={null}>
                <AnimatedOrb />
                <Preload all />
              </Suspense>
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                autoRotate
                autoRotateSpeed={0.6}
              />
            </Canvas>
          </motion.div>
        </div>
      </header>

      {/* ABOUT */}
      <Section id="about">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <h2 className="text-3xl font-bold mb-4">About Me</h2>
            <p className="text-slate-300 leading-relaxed">
              I'm a MERN stack developer focused on building production-ready
              apps. I love turning complex problems into clean, user-friendly
              experiences. My toolkit includes React, Node.js, Express, MongoDB,
              Tailwind CSS, and motion/3D libraries when the UI needs to wow.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <div className="text-primary">•</div>
                <div>
                  <div className="font-semibold">Performance-first</div>
                  <div className="text-slate-400 text-sm">
                    Fast load times and a snappy UX.
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary">•</div>
                <div>
                  <div className="font-semibold">Scalable APIs</div>
                  <div className="text-slate-400 text-sm">
                    RESTful design, authentication, and proper error handling.
                  </div>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card bg-base-100 border border-white/5 p-6 shadow-xl"
          >
            <div className="text-center">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
                FH
              </div>
              <h3 className="text-xl font-semibold">Ratul Hasan</h3>
              <p className="text-sm text-slate-400">MERN Stack Developer</p>
              <div className="mt-4 flex justify-center gap-3">
                <a className="btn btn-ghost btn-sm">LinkedIn</a>
                <a className="btn btn-ghost btn-sm">GitHub</a>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section
        id="projects"
        className="bg-gradient-to-b from-transparent to-black/20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="card p-6 border border-white/5 shadow-lg"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                    <p className="text-slate-400 mt-2">{p.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t, i) => (
                        <div key={i} className="badge badge-outline">
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-primary"
                    >
                      Live
                    </a>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-ghost"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Let's build something together
          </h2>
          <p className="text-slate-300 mb-6">
            Available for freelance and full-time roles. Tell me about your
            project and I'll get back to you.
          </p>

          <form className="grid grid-cols-1 gap-4">
            <input
              className="input input-bordered w-full"
              placeholder="Your name"
            />
            <input
              className="input input-bordered w-full"
              placeholder="Email"
            />
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Brief message"
            ></textarea>
            <div className="flex justify-center">
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </div>
          </form>

          <div className="mt-8 flex justify-center gap-4 text-slate-400">
            <a>GitHub</a>
            <a>LinkedIn</a>
            <a>Twitter</a>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-400">
          © {new Date().getFullYear()} Ratul Hasan — Built with React, Tailwind &
          ❤️
        </div>
      </footer>

      {/* small accessibility / skip link */}
      <a href="#main" className="sr-only">
        Skip to content
      </a>
    </div>
  );
}
