'use client';

import { motion } from 'framer-motion';

const certifications = [
  {
    name: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
    badgeUrl: 'https://images.credly.com/images/0e284c3f-5164-4b21-8660-0d84737941bc/image.png',
    credlyUrl: 'https://www.credly.com/badges/9e92fdcd-43a2-43ef-af70-5dc871830471/public_url',
  },
  {
    name: 'Oracle Cloud Infrastructure 2023 AI Certified Foundations Associate',
    issuer: 'Oracle',
    logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/oracle/oracle-original.svg',
    badgeUrl: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/oracle/oracle-original.svg',
    credlyUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=9B96A0A5BC5AC2EBC3C8152FAACA356ED55E37ED446F69D91CBA27DA6ED185D9',
  },
];

export default function Certifications() {
  return (
    <section className="py-10 md:py-16 px-4 md:px-0 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Certifications</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white">Proof of the platforms and cloud skills I rely on</h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-300 leading-7">
          Recognized certifications that reflect the expertise I bring to architecture, cloud integration, and AI-enabled production systems.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
        {certifications.map((cert, certIndex) => (
          <motion.a
            key={certIndex}
            href={cert.credlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-1 hover:border-emerald-400/40"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: certIndex * 0.1 }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400/60 via-transparent to-emerald-400/10" />
            <div className="relative flex flex-col items-center gap-5 text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-white/5 p-4 transition duration-300 group-hover:bg-emerald-400/10">
                <img
                  src={cert.badgeUrl}
                  alt={cert.name}
                  width={100}
                  height={100}
                  className="object-contain w-full h-full"
                  onError={(event) => {
                    const target = event.currentTarget;
                    target.src = cert.logo;
                  }}
                />
              </div>

              <div className="space-y-3 px-2">
                <h3 className="text-lg sm:text-xl font-semibold text-white">{cert.name}</h3>
                <p className="text-sm text-gray-400">{cert.issuer}</p>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
