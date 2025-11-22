import * as React from "react";
import { motion } from "framer-motion";
import { TeamMember } from "../types";

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Alex Chen",
    role: "Frontend Lead",
    image: "https://picsum.photos/id/64/200/200",
  },
  {
    id: 2,
    name: "Sarah Jones",
    role: "UI/UX Design",
    image: "https://picsum.photos/id/65/200/200",
  },
  {
    id: 3,
    name: "Mike Ross",
    role: "Backend Arch",
    image: "https://picsum.photos/id/91/200/200",
  },
  {
    id: 4,
    name: "Emily Dao",
    role: "DevOps",
    image: "https://picsum.photos/id/129/200/200",
  },
  {
    id: 5,
    name: "David Kim",
    role: "Full Stack",
    image: "https://picsum.photos/id/177/200/200",
  },
  {
    id: 6,
    name: "Lisa Ray",
    role: "Mobile Dev",
    image: "https://picsum.photos/id/203/200/200",
  },
  {
    id: 7,
    name: "Tom Ford",
    role: "Security",
    image: "https://picsum.photos/id/338/200/200",
  },
];

const marqueeList = [
  ...teamMembers,
  ...teamMembers,
  ...teamMembers,
  ...teamMembers,
];

const TeamTicker: React.FC = () => {
  return (
    <section className="py-12 border-b border-white/5 bg-black overflow-hidden relative w-full">
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-20 pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-20 pointer-events-none"></div>

      <div className="flex w-full">
        <motion.div
          className="flex gap-8 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 50,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {marqueeList.map((member, idx) => (
            <div
              key={`${member.id}-${idx}`}
              className="relative group shrink-0"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full grayscale group-hover:grayscale-0 transition-all duration-300 cursor-pointer overflow-hidden border border-neutral-800 group-hover:border-white group-hover:scale-110 bg-neutral-900">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="absolute -top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-30 transform translate-y-2 group-hover:translate-y-0">
                <div className="bg-white text-black px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  {member.name}
                  <span className="block text-[8px] font-normal text-neutral-500 normal-case tracking-normal">
                    {member.role}
                  </span>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TeamTicker;
