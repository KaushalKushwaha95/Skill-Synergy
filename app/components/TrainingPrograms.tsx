
const TrainingPrograms = () => {
  return (
    <section className="bg-zinc-100 py-12 sm:py-16 px-4 sm:px-6 md:px-10 lg:px-16">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10">

          <span className="text-[10px] sm:text-xs text-zinc-900 bg-white rounded-full px-5 sm:px-6 py-2">
            WHY SKILL SYNERGY?
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-medium text-zinc-900 mt-6 leading-tight">
            Highlights of Our IT Training Programs
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 max-w-md mx-auto mt-3 leading-6">
            Build industry-relevant skills through practical training, expert guidance and career-focused learning.
          </p>

        </div>

        <div className="flex flex-col gap-4 sm:gap-5">

          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-4 sm:gap-5">

            {/* Card 1 */}
            <div className="w-full md:w-[60%] min-h-[220px] md:min-h-[240px] bg-white rounded-xl hover:shadow-md transition-all duration-300 p-5 sm:p-6 flex flex-col justify-center">

              <div className="size-10 sm:size-11 bg-zinc-900 rounded-lg mb-4 sm:mb-5"></div>

              <h3 className="text-sm sm:text-base font-medium text-zinc-900">
                Industry-Relevant Curriculum
              </h3>

              <p className="text-sm sm:text-base leading-6 text-zinc-800 mt-2.5">
                Learn the latest technologies and tools through a structured curriculum designed around current industry requirements.
              </p>

            </div>

            {/* Card 2 */}
            <div className="w-full md:w-[40%] min-h-[190px] md:min-h-[240px] bg-white rounded-xl hover:shadow-md transition-all duration-300 px-5 sm:px-6 py-6 flex flex-col justify-center">

              <div className="size-10 sm:size-11 bg-zinc-900 rounded-lg mb-4 sm:mb-5"></div>

              <h3 className="text-sm sm:text-base font-medium text-zinc-900">
                Hands-on Practical Training
              </h3>

              <p className="text-sm sm:text-base leading-6 text-zinc-800 mt-2.5">
                Work on real-world projects, practical assignments and live scenarios to gain industry exposure.
              </p>

            </div>

          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row gap-4 sm:gap-5">

            {/* Card 3 */}
            <div className="w-full md:w-[40%] min-h-[190px] md:min-h-[240px] bg-white rounded-xl hover:shadow-md transition-all duration-300 px-5 sm:px-6 py-6 flex flex-col justify-center">

              <div className="size-10 sm:size-11 bg-zinc-900 rounded-lg mb-4 sm:mb-5"></div>

              <h3 className="text-sm sm:text-base font-medium text-zinc-900">
                Expert Mentorship
              </h3>

              <p className="text-sm sm:text-base leading-6 text-zinc-800 mt-2.5">
                Receive personalized guidance from skilled trainers throughout your learning journey.
              </p>

            </div>

            {/* Card 4 */}
            <div className="w-full md:w-[60%] min-h-[220px] md:min-h-[240px] bg-white rounded-xl hover:shadow-md transition-all duration-300 p-5 sm:p-6 flex flex-col justify-center">

              <div className="size-10 sm:size-11 bg-zinc-900 rounded-lg mb-4 sm:mb-5"></div>

              <h3 className="text-sm sm:text-base font-medium text-zinc-900">
                Flexible Learning Options
              </h3>

              <p className="text-sm sm:text-base leading-6 text-zinc-800 mt-2.5">
                Choose between online and offline classes with flexible batch timings that suit your learning schedule.
              </p>

            </div>

          </div>

          {/* Row 3 */}
          <div className="flex justify-center">

            {/* Card 5 */}
            <div className="w-full md:w-[60%] min-h-[190px] md:min-h-[220px] bg-white rounded-xl hover:shadow-md transition-all duration-300 px-5 sm:px-6 py-6 flex flex-col justify-center">

              <div className="size-10 sm:size-11 bg-zinc-900 rounded-lg mb-4 sm:mb-5"></div>

              <h3 className="text-sm sm:text-base font-medium text-zinc-900">
                Placement Assistance
              </h3>

              <p className="text-sm sm:text-base leading-6 text-zinc-800 mt-2.5">
                Get end-to-end career support, including resume preparation, interview training and job referrals.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default TrainingPrograms
