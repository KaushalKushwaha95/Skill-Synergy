
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Laptop,
  Users
} from "lucide-react";

const Hero = () => {
  return (
    <section className='w-full min-h-screen bg-[url("/image/hero.png")] bg-cover bg-center bg-no-repeat px-4 sm:px-6 md:px-10 lg:px-16 pb-12 sm:pb-16 lg:pb-20 overflow-hidden'>

      <div className="w-full max-w-7xl mx-auto pt-32 sm:pt-36 md:pt-44 lg:pt-48 xl:pt-52 md:pl-8 lg:pl-12 xl:pl-16">

        {/* Badge */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pl-3 pr-4 py-2.5 rounded-full border border-zinc-700 w-fit mx-auto md:mx-0">

          <div className="relative flex size-3.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#DEECBF]/90 opacity-75 animate-ping"></span>
            <span className="relative inline-flex size-2 rounded-full bg-[#DEECBF]"></span>
          </div>

          <p className="text-[10px] sm:text-xs text-white flex items-center gap-1.5">
            <span>CAREER-FOCUSED</span>
            <span className='size-1 rounded-full bg-white'></span>
            <span>INDUSTRY-READY</span>
          </p>
        </div>

        {/* Heading */}
        <h1 className='text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-tight max-w-[655px] mt-6 sm:mt-8 text-center md:text-left mx-auto md:mx-0'>
          Build Your Skills.
          <span className='text-[#DEECBF]'> Shape Your Future.</span>
        </h1>

        {/* Description */}
        <p className='text-white text-sm sm:text-base leading-6 max-w-[484px] mt-4 text-center md:text-left mx-auto md:mx-0 px-2 md:px-0'>
          Upgrade your career with industry-oriented training in Web Development, Python, Digital Marketing and more. Learn from experts through practical projects and real-world experience.
        </p>

        {/* Buttons */}
        <div className='flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-5 mt-8 sm:mt-10 w-full sm:w-fit'>

          <button className="flex items-center justify-center w-full sm:w-auto gap-2 bg-[#DEECBF] text-black font-medium tracking-[-0.02em] px-5 py-3 rounded-lg transition cursor-pointer hover:bg-[#cce5a5]">
            Explore Courses
            <ArrowRight size={20}/>
          </button>

          <button className='flex items-center justify-center w-full sm:w-auto gap-3 bg-[#0E1617]/70 text-white tracking-[-0.02em] font-medium border border-zinc-700 hover:border-zinc-500 px-5 py-3 rounded-lg cursor-pointer transition'>
            Contact Us
            <ArrowRight size={20} />
          </button>

        </div>

        {/* Stats */}
        <div className='bg-linear-to-r from-[#0E1617] to-[#1B2423] border border-[#3D493E] p-4 sm:p-6 md:px-8 md:py-6 rounded-2xl w-full mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 min-[400px]:grid-cols-2 lg:flex lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-y-8 lg:gap-6'>

          {/* Stat 1 */}
          <div className='flex items-center gap-3 md:gap-4'>
            <div className='size-11 sm:size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
              <Users size={28} className="text-white"/>
            </div>
            <div className='flex flex-col gap-1 text-left'>
              <h3 className='text-white text-2xl md:text-[28px] leading-none tracking-tight'>500+</h3>
              <p className='text-white/75 text-xs sm:text-sm'>Students Trained</p>
            </div>
          </div>

          <div className='hidden lg:block w-px h-13 bg-[#3D493E]/50'></div>

          {/* Stat 2 */}
          <div className='flex items-center gap-3 md:gap-4'>
            <div className='size-11 sm:size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
              <GraduationCap size={28} className="text-white"/>
            </div>
            <div className='flex flex-col gap-1 text-left'>
              <h3 className='text-white text-2xl md:text-[28px] leading-none tracking-tight'>Expert</h3>
              <p className='text-white/75 text-xs sm:text-sm'>Mentorship</p>
            </div>
          </div>

          <div className='hidden lg:block w-px h-13 bg-[#3D493E]/50'></div>

          {/* Stat 3 */}
          <div className='flex items-center gap-3 md:gap-4'>
            <div className='size-11 sm:size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
              <BookOpen size={28} className="text-white"/>
            </div>
            <div className='flex flex-col gap-1 text-left'>
              <h3 className='text-white text-2xl md:text-[28px] leading-none tracking-tight'>10+</h3>
              <p className='text-white/75 text-xs sm:text-sm'>Industry Courses</p>
            </div>
          </div>

          <div className='hidden lg:block w-px h-13 bg-[#3D493E]/50'></div>

          {/* Stat 4 */}
          <div className='flex items-center gap-3 md:gap-4'>
            <div className='size-11 sm:size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
              <Laptop size={28} className="text-white"/>
            </div>
            <div className='flex flex-col gap-1.5 text-left'>
              <h3 className='text-white text-base md:text-xl leading-none tracking-tight'>Practical</h3>
              <p className='text-white/75 text-xs sm:text-sm'>Project-Based Learning</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero
