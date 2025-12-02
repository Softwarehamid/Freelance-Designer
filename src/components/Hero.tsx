import { ArrowDown, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-slate-50 to-teal-50 relative overflow-hidden">
      <div className="absolute top-0 -right-40 w-80 h-80 bg-gradient-to-br from-blue-200 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute -bottom-20 left-20 w-72 h-72 bg-gradient-to-br from-teal-200 to-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-slate-200 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.08)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(20,184,166,0.08)_0%,transparent_50%)]"></div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            AO
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
          Abdulhamd Oguntade
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-4 font-light">
          Freelance Designer
        </p>

        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Crafting beautiful digital experiences through thoughtful design,
          brand identity, and visual storytelling.
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="#contact"
            className="bg-slate-900 text-white px-8 py-3 rounded-full hover:bg-slate-800 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Mail className="w-5 h-5" />
            Get in Touch
          </a>

          <a
            href="#projects"
            className="border-2 border-slate-900 text-slate-900 px-8 py-3 rounded-full hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg transform hover:-translate-y-0.5"
          >
            View Work
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-slate-400 hover:text-slate-600 transition-colors animate-bounce"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  );
}
