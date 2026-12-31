
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";

const CTASection = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-16 py-14 sm:py-20">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-2xl bg-zinc-950 px-6 sm:px-10 lg:px-16 py-12 sm:py-16">

        {/* Background Decoration */}
        <div className="absolute -top-24 -right-20 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-28 -left-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-xs sm:text-sm text-blue-300 mb-6">
            <GraduationCap size={17} />
            START YOUR LEARNING JOURNEY
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight">
            Ready to Build Your
            <span className="text-blue-400"> Future?</span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 leading-7 mt-5 max-w-2xl mx-auto">
            Upgrade your skills with industry-focused training,
            practical projects and expert mentorship. Take the
            next step towards your career with Skill Synergy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">

            <a
              href="/courses"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-lg text-sm font-medium transition duration-300"
            >
              Explore Courses
              <BookOpen size={18} />
            </a>

            <a
              href="/contact"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 border border-zinc-600 hover:border-white text-white px-7 py-3.5 rounded-lg text-sm font-medium transition duration-300"
            >
              Contact Us
              <ArrowRight size={18} />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
