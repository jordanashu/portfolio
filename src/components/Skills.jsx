import { Cpu } from 'lucide-react';
import { TechUniverseSpheres } from './TechUniverseSpheres';
import { SectionHeading } from './ui/section-heading';

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 relative overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="04 // Tech Ecosystem"
          icon={Cpu}
          title="My Technology"
          highlight="Universe"
          description="The tools and technologies I use to transform ideas into intelligent digital experiences."
          className="mb-10"
        />

        {/* Interactive OriginKit Rubber Spheres Showcase */}
        <TechUniverseSpheres />
      </div>
    </section>
  );
}
