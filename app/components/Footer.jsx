
import {
  ArrowUpRight,
  MapPin,
  BookOpen,
  ChevronRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-14 sm:pt-16 pb-6 px-5 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12">

          {/* About */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-semibold tracking-wide">
              Skill <span className="text-blue-400">Synergy</span>
            </h2>

            <p className="text-sm text-zinc-400 leading-7 mt-5 max-w-sm">
              Transform your career with expert-led training programs
              and skill development. Learn technical skills, digital
              marketing and career-focused practices to prepare for
              todays competitive job market.
            </p>

            <a
              href="/courses"
              className="inline-flex items-center gap-2 mt-6 text-sm
              font-medium text-blue-400 hover:text-blue-300 transition"
            >
              Explore Courses <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm text-zinc-400">
              {[
                ["Home", "/home"],
                ["About Us", "/about"],
                ["Courses", "/courses"],
                ["Our Placement", "/ourplacement"],
                ["Blog", "/blog"],
                ["Contact", "/contact"],
              ].map(([name, link]) => (
                <li key={name}>
                  <a
                    href={link}
                    className="flex items-center gap-2 hover:text-blue-400 transition"
                  >
                    <ChevronRight size={15} />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Popular Courses
            </h3>

            <ul className="space-y-3 text-sm text-zinc-400">
              {[
                "Front-End Development",
                "Python with Django",
                "PHP with Laravel",
                "Digital Marketing",
              ].map((course) => (
                <li key={course}>
                  <a
                    href="/courses"
                    className="flex items-center gap-2 hover:text-blue-400 transition"
                  >
                    <BookOpen size={15} />
                    {course}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Our Location
            </h3>

            <div className="flex items-start gap-3 text-sm text-zinc-400 leading-6">
              <MapPin
                size={19}
                className="text-blue-400 shrink-0 mt-1"
              />
              <p>
                Jankipuram,
                <br />
                Lucknow, Uttar Pradesh, India
              </p>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-white mb-2">
                Learning Options
              </h4>
              <p className="text-sm text-zinc-400">
                Online & Offline Classes
              </p>
            </div>

            <a
              href="/contact"
              className="inline-flex items-center gap-2 mt-6 bg-blue-600
              hover:bg-blue-700 px-5 py-3 rounded-lg text-sm font-medium
              transition"
            >
              Get in Touch <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-zinc-800 pt-6 flex flex-col
        sm:flex-row items-center justify-between gap-4">

          <p className="text-xs sm:text-sm text-zinc-500 text-center">
            © {new Date().getFullYear()} Skill Synergy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
