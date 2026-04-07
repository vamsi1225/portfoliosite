"use client"

// Using reliable CDN sources for high-quality technology logos
const technologies = [
  { name: 'AWS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Angular', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg' },
  { name: 'Bootstrap', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original-wordmark.svg' },
  { name: 'CSS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original-wordmark.svg' },
  { name: 'Express', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original-wordmark.svg' },
  { name: 'Git', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original-wordmark.svg' },
  { name: 'GraphQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain-wordmark.svg' },
  { name: 'HTML', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original-wordmark.svg' },
  { name: 'Jest', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/jest/jest-plain.svg' },
  { name: 'JavaScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg' },
  { name: 'Material Angular', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg' },
  { name: 'MongoDB', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original-wordmark.svg' },
  { name: 'MySQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original-wordmark.svg' },
  { name: 'Next.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original-wordmark.svg' },
  { name: 'Node.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original-wordmark.svg' },
  { name: 'PostgreSQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original-wordmark.svg' },
  { name: 'Postman', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original-wordmark.svg' },
  { name: 'TypeScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg' },
];

export default function Skills() {
  return (
    <section className="py-10 md:py-14 px-4 md:px-0 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">Skills</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white">Technology skillset</h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-300 leading-7">
          The tools and frameworks I use to build modern, reliable, and expressive web applications.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="group flex flex-col items-center justify-center gap-4 rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-5 text-center transition-transform duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-slate-900/90"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/5 p-4 transition duration-300 group-hover:bg-emerald-400/10">
              <img
                src={tech.logo}
                alt={tech.name}
                width={64}
                height={64}
                className="object-contain w-full h-full"
              />
            </div>
            <span className="text-sm font-semibold text-gray-100">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}