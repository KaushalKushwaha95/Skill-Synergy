import { ArrowRight, BookOpen, GraduationCap, Laptop, Users } from "lucide-react";
const Hero = () => {
  return (  
        <div className='w-full bg-[url("/image/hero.png")] h-auto px-4 sm:px-6 md:px-10 lg:px-16 bg-cover bg-center bg-no-repeat pb-20 overflow-hidden'>
          <div className="px-4 md:px-0 md:pl-16 lg:pl-24 xl:pl-32 mt-30 md:mt-48 w-full max-md:flex max-md:flex-col max-md:items-center">
            <div className="flex flex-wrap items-center justify-center gap-2 pl-3 pr-4 py-2.5 rounded-full border border-zinc-700 w-fit">
              <div className="relative flex size-3.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#DEECBF]/90 opacity-75 animate-ping duration-300"></span>
                <span className="relative inline-flex size-2 rounded-full bg-[#DEECBF]"></span>
              </div>
              <p className="text-xs text-white flex items-center gap-1.5">
                <span>CAREER-FOCUSED</span>
                <span className='size-1 rounded-full flex items-center bg-white'></span>
                <span>INDUSTRY-READY</span>
                </p>    
            </div>

            <h1 className='text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-[40px] leading-tight max-w-[655px] mt-8 max-md:text-center'>
              Build Your Skills. <span className='text-[#DEECBF]'>Shape Your Future.</span>
            </h1>

            <p className='text-white text-sm md:text-base/6 max-w-[484px] mt-4 max-md:text-center max-md:px-2'>Upgrade your career with industry-oriented training in Web Development, Python, Digital Marketing and more. Learn from experts through practical projects and real-world experience.</p>

            <div className='flex max-sm:flex-col items-center justify-center md:justify-start gap-5 mt-10 w-full sm:w-fit'>
              <button className="flex items-center justify-center max-sm:w-full gap-2 bg-[#DEECBF] text-black font-medium tracking-[-0.02em] px-5 py-2.5 rounded-lg transition cursor-pointer group">
                Explore Courses
                <ArrowRight size={20}/>
              </button>
              <button className='flex items-center justify-center max-sm:w-full gap-3 max-md:bg-linear-to-r from-[#0E1617] to-[#1B2423] text-white tracking-[-0.02em] font-medium border border-zinc-700 hover:border-zinc-500 px-5 py-2.5 rounded-lg cursor-pointer'>
                	Contact Us
                    <ArrowRight size={20} />
              </button>
            </div>

            <div className='bg-linear-to-r from-[#0E1617] to-[#1B2423] border border-[#3D493E] p-6 md:px-8 md:py-6 rounded-2xl w-full sm:w-fit mt-16 md:mt-20 grid grid-cols-2 md:flex md:flex-row items-start md:items-center gap-y-7 gap-x-4 md:gap-8'>
              {/* Stat 1 */}
              <div className='flex items-center gap-3 md:gap-4'>
                <div className='size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
                  <Users size={40} className="text-white"/>
                </div>
                <div className='flex flex-col gap-1 text-left'>
                  <h3 className='text-white text-2xl md:text-[28px] leading-none tracking-tight'>500+</h3>
                  <p className='text-white/75 text-xs sm:text-sm leading-none'>Students Trained</p>
                </div>
              </div>

              <div className='hidden md:block w-px h-13 bg-[#3D493E]/50'></div>

              {/* Stat 2 */}
              <div className='flex items-center gap-3 md:gap-4'>
                <div className='size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
                  <GraduationCap size={40} className="text-white"/>
              </div>
                <div className='flex flex-col gap-1 text-left'>
                  <h3 className='text-white text-2xl md:text-[28px] leading-none tracking-tight'>Expert</h3>
                  <p className='text-white/75 text-xs sm:text-sm leading-none'>Mentorship</p>
                </div>
              </div>
              {/* Stat 3 */}
              <div className='flex items-center gap-3 md:gap-4'>
                <div className='size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
                  <BookOpen size={40} className="text-white"/>
                  </div>
                <div className='flex flex-col gap-1 text-left'>
                  <h3 className='text-white text-2xl md:text-[28px] leading-none tracking-tight'>10+</h3>
                  <p className='text-white/75 text-xs sm:text-sm leading-none'>Industry Courses</p>
                </div>
              </div>

              <div className='hidden md:block w-px h-13 bg-[#3D493E]/50'></div>

              {/* Stat 4 */}
              <div className='flex items-center gap-3 md:gap-4'>
                <div className='size-12 md:size-14 rounded-full bg-[#1B2423] border border-[#3D493E] flex shrink-0 items-center justify-center'>
                  <Laptop size={40} className="text-white"/>
              </div>
                <div className='flex flex-col gap-1.5 text-left'>
                  <h3 className='text-white text-base md:text-xl leading-none tracking-tight'>Practical</h3>
                  <p className='text-white/75 text-xs sm:text-sm leading-none'>Project-Based Learning</p>
                </div>
              </div>
            </div>
          </div>
        </div>
  )
}
export default Hero