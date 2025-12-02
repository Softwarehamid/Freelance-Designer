import { Palette, Layout, Package, Smartphone, Pen, Megaphone } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Palette,
      title: 'Brand Identity',
      description: 'Logo design, color systems, typography, and comprehensive brand guidelines.',
    },
    {
      icon: Layout,
      title: 'Web Design',
      description: 'Responsive website designs that blend aesthetics with user experience.',
    },
    {
      icon: Smartphone,
      title: 'UI/UX Design',
      description: 'Intuitive interfaces and seamless user experiences for apps and platforms.',
    },
    {
      icon: Package,
      title: 'Packaging Design',
      description: 'Product packaging that stands out on shelves and tells your brand story.',
    },
    {
      icon: Pen,
      title: 'Illustration',
      description: 'Custom illustrations and visual assets tailored to your brand needs.',
    },
    {
      icon: Megaphone,
      title: 'Marketing Materials',
      description: 'Social media graphics, print collateral, and campaign visuals.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white via-slate-50/40 to-white relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gradient-to-bl from-teal-100 to-transparent rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute -bottom-20 left-1/4 w-72 h-72 bg-gradient-to-tr from-blue-100 to-transparent rounded-full filter blur-3xl opacity-15"></div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What I Do
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive design services to elevate your brand and connect with your audience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-2xl border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="bg-slate-900 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {service.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
