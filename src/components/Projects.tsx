import { ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Brand Identity - TechStart',
      category: 'Branding',
      description: 'Complete brand identity system for a tech startup including logo, color palette, and brand guidelines.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'E-Commerce Website - Luxe Fashion',
      category: 'Web Design',
      description: 'Modern e-commerce platform design with focus on user experience and conversion optimization.',
      color: 'from-rose-500 to-pink-500',
    },
    {
      title: 'Mobile App UI - FitTrack',
      category: 'UI/UX Design',
      description: 'Intuitive fitness tracking app interface with custom illustrations and micro-interactions.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Editorial Design - Creative Magazine',
      category: 'Print Design',
      description: 'Magazine layout and typography design for a quarterly arts and culture publication.',
      color: 'from-amber-500 to-orange-500',
    },
    {
      title: 'Social Media Campaign - EcoLife',
      category: 'Digital Marketing',
      description: 'Cohesive social media visual identity and content templates for sustainability brand.',
      color: 'from-green-500 to-lime-500',
    },
    {
      title: 'Packaging Design - Artisan Coffee Co.',
      category: 'Product Design',
      description: 'Premium coffee packaging design with hand-drawn illustrations and sustainable materials.',
      color: 'from-yellow-600 to-orange-600',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-gradient-to-br from-blue-150 to-transparent rounded-full filter blur-3xl opacity-15"></div>
      <div className="absolute bottom-1/3 -right-32 w-80 h-80 bg-gradient-to-tl from-slate-200 to-transparent rounded-full filter blur-3xl opacity-10"></div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A selection of recent work spanning branding, web design, and visual identity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-slate-700">
                  {project.category}
                </div>
                <div className="absolute bottom-4 right-4 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 shadow-lg">
                  <ExternalLink className="w-5 h-5 text-slate-700" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
