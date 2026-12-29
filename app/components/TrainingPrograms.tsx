import Image from "next/image"
const TrainingPrograms = () => {
    return (
        <>
         <section className="bg-zinc-100 py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-9">
                        <span className="text-xs text-zinc-900 bg-white rounded-full px-6 py-2">WHY SKILL SYNERGY?</span>
                        <h1 className="text-4xl md:text-[40px] font-medium text-zinc-900 mt-6">Highlights of Our IT Training Programs</h1>
                        <p className="text-base text-zinc-600 max-w-sm mx-auto mt-3">Build industry-relevant skills through practical training, expert guidance and career-focused learning.</p>
                    </div>

                    <div className="flex flex-col gap-5">
                        {/* Row 1 */}
                        <div className="flex flex-col md:flex-row gap-5">
                            <div className="md:w-[60%] md:h-60 bg-white rounded-xl hover:shadow-sm transition-all duration-300 p-5 flex flex-col md:flex-row gap-5">
                                {/* <Image src="https://assets.prebuiltui.com/components/feature-sections/feature-workspace-img.png" alt="Feature workspace" className="w-full h-48 md:h-full md:w-[45%] object-cover rounded-2xl" /> */}
                                <div className="flex flex-col mt-2">
                                    <div className="size-11 bg-zinc-900 rounded-lg flex items-center justify-center mb-5">
                                          </div>
                                    <h3 className="text-sm font-medium text-zinc-900">Industry-Relevant Curriculum</h3>
                                    <p className="text-sm/6 text-zinc-800 mt-2.5">Learn the latest technologies and tools through a structured curriculum designed around current industry requirements.</p>
                                </div>
                            </div>

                            <div className="md:w-[40%] bg-white rounded-xl hover:shadow-sm transition-all duration-300 px-6 py-6 md:pt-7">
                                <div className="size-11 bg-zinc-900 rounded-lg flex items-center justify-center mb-5">
                                </div>
                                <h3 className="text-sm font-medium text-zinc-900">Hands-on Practical Training</h3>
                                <p className="text-sm text-zinc-800 mt-2.5">Gain practical experience through live projects, assignments and real-world learning activities.</p>
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className="flex flex-col md:flex-row gap-5">
                            <div className="md:w-[40%] bg-white rounded-xl hover:shadow-sm transition-all duration-300 px-6 py-6 md:pt-7">
                                <div className="size-11 bg-zinc-900 rounded-lg flex items-center justify-center mb-5">
                                </div>
                                <h3 className="text-sm font-medium text-zinc-900">Expert Mentorship</h3>
                                <p className="text-sm text-zinc-800 mt-2.5">Get personalized guidance and support from experienced trainers throughout your learning journey.</p>
                            </div>

                            <div className="md:w-[60%] md:h-60 bg-white rounded-xl hover:shadow-sm transition-all duration-300 p-5 flex flex-col md:flex-row gap-5">
                                {/* <Image src="https://assets.prebuiltui.com/components/feature-sections/feature-minimal-office-img.png" alt="Feature office" className="w-full h-48 md:h-full md:w-[45%] object-cover rounded-2xl" /> */}
                                <div className="flex flex-col mt-2">
                                    <div className="size-11 bg-zinc-900 rounded-lg flex items-center justify-center mb-5">
                                    </div>
                                    <h3 className="text-sm font-medium text-zinc-900">Placement Assistance</h3>
                                    <p className="text-sm/6 text-zinc-800 mt-2.5">Prepare for career opportunities with resume building, interview preparation and job referral support.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default TrainingPrograms