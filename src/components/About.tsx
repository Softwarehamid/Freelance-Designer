import { Award, Users, Coffee } from "lucide-react";

export default function About() {
  const stats = [
    { icon: Award, label: "Years Experience", value: "8+" },
    { icon: Users, label: "Happy Clients", value: "150+" },
    { icon: Coffee, label: "Projects Completed", value: "200+" },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white via-blue-50/30 to-white relative overflow-hidden"
    >
      <div className="absolute top-20 -left-32 w-96 h-96 bg-gradient-to-br from-blue-100 to-transparent rounded-full filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 -right-40 w-80 h-80 bg-gradient-to-tl from-teal-100 to-transparent rounded-full filter blur-3xl opacity-20"></div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              About Me
            </h2>

            <div className="space-y-4 text-slate-600 leading-relaxed text-lg">

              <p>
                Hi, I’m Abdulhamid — a passionate freelance designer who blends strategic thinking with modern design to create meaningful digital experiences. I specialize in clean visual aesthetics, brand identity, and web design that not only look polished but communicate clearly and convert effectively.
              </p>
              <p>
                With a strong eye for detail and a commitment to quality, I craft design solutions that are accessible, intentional, and memorable. My approach centers on understanding a client’s vision, elevating it through thoughtful creativity, and delivering work that drives results.
              </p>

              <p>
               When I’m not designing, you’ll find me exploring new trends in digital design, building creative projects, or enjoying a quiet moment with a fresh cup of coffee while sketching new ideas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {stats.map((stat, index) => (
              <div
              >
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-slate-900">
                      {stat.value}
                    </div>
                    <div className="text-slate-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
