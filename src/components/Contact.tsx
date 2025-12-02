import { Mail, Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Contact() {
  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white relative overflow-hidden">
      <div className="absolute top-0 -right-32 w-96 h-96 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-full filter blur-3xl"></div>
      <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-gradient-to-tr from-teal-500/20 to-transparent rounded-full filter blur-3xl"></div>
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Work Together
        </h2>

        <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl mx-auto">
          Have a project in mind? I'd love to hear about it. Get in touch and let's create
          something amazing together.
        </p>

        <a
          href="mailto:hello@abdulhamd.design"
          className="inline-flex items-center gap-3 bg-white text-slate-900 px-10 py-4 rounded-full hover:bg-slate-100 transition-all duration-300 text-lg font-medium shadow-xl hover:shadow-2xl transform hover:-translate-y-1 mb-12"
        >
          <Mail className="w-6 h-6" />
          hello@abdulhamd.design
        </a>

        <div className="flex justify-center gap-6 mb-12">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:scale-110"
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        <div className="pt-12 border-t border-white/10">
          <p className="text-slate-400">
            © 2024 Abdulhamd Oguntade. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
