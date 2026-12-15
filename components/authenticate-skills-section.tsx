"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default  function AuthenticateSkillsSection() {
  return (
    <section className="py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Left side stacked images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative w-full md:w-1/3 h-[420px] md:h-[480px]"
          >
            {/* Top-Left Card */}
            <div className="group absolute top-0 left-0 w-[68%] h-[68%] -rotate-12 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 ease-out z-10 cursor-pointer shadow-xl rounded-xl">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full border-2 border-white"
              />
            </div>

            {/* Bottom-Right Card */}
            <div className="group absolute bottom-0 right-0 w-[68%] h-[68%] rotate-6 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 ease-out z-20 cursor-pointer shadow-xl rounded-xl">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full border-2 border-white"
              />
            </div>
          </motion.div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full md:w-1/3 text-center my-6 md:my-0 z-20 px-2"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side stacked images */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full md:w-1/3 h-[420px] md:h-[480px]"
          >
            {/* Top-Right Card */}
            <div className="group absolute top-0 right-0 w-[68%] h-[68%] rotate-12 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 ease-out z-10 cursor-pointer shadow-xl rounded-xl">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full border-2 border-white"
              />
            </div>

            {/* Bottom-Left Card */}
            <div className="group absolute bottom-0 left-0 w-[68%] h-[68%] -rotate-6 hover:rotate-0 hover:scale-105 hover:z-30 transition-all duration-300 ease-out z-20 cursor-pointer shadow-xl rounded-xl">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="rounded-xl object-cover w-full h-full border-2 border-white"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
