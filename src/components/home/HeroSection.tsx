import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hammer, Sparkles, Code, Mic } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#e23d28_1px,transparent_1px)]" style={{ backgroundSize: '24px 24px' }}></div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:gap-16 items-center">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                <Sparkles size={16} className="mr-1" />
                Your Friendly AI Assistant
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Meet Your Creative
                <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  AI Friend
                </span>
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Whether you're a student learning to code, a writer crafting stories, or just curious about AI - I'm here to help you learn, create, and explore!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4"
            >
              <Link
                to="/register"
                className="btn btn-primary py-3 px-8 text-lg rounded-full"
              >
                Start Your Adventure!
              </Link>
              <Link
                to="#features"
                className="btn btn-outline border-white/20 bg-white/10 text-white hover:bg-white/20 py-3 px-8 text-lg rounded-full"
              >
                See What I Can Do
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center space-x-4 text-sm"
            >
              <div className="flex -space-x-2">
                <img
                  className="h-8 w-8 rounded-full border-2 border-black"
                  src="https://images.pexels.com/photos/3755511/pexels-photo-3755511.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Young student"
                />
                <img
                  className="h-8 w-8 rounded-full border-2 border-black"
                  src="https://images.pexels.com/photos/3771839/pexels-photo-3771839.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Teenager"
                />
                <img
                  className="h-8 w-8 rounded-full border-2 border-black"
                  src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Adult"
                />
              </div>
              <span className="text-gray-300">
                Join <span className="font-medium text-white">10,000+</span> learners of all ages!
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative"
          >
            <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary to-accent opacity-75 blur-lg"></div>
            <div className="relative rounded-2xl bg-gray-900 p-2 shadow-xl ring-1 ring-gray-800">
              <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2">
                <div className="flex items-center space-x-2">
                  <Hammer size={20} className="text-primary" />
                  <span className="font-medium">Chat with Me!</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="inline-block h-3 w-3 rounded-full bg-red-500"></span>
                  <span className="inline-block h-3 w-3 rounded-full bg-yellow-500"></span>
                  <span className="inline-block h-3 w-3 rounded-full bg-green-500"></span>
                </div>
              </div>
              
              <div className="h-[380px] overflow-hidden p-4">
                <div className="mb-4 flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800">
                    <Code size={16} className="text-gray-400" />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-gray-800 px-4 py-3">
                    <p className="text-base text-gray-300">
                      Hi! Can you help me learn about space? 🚀
                    </p>
                  </div>
                </div>
                
                <div className="mb-4 flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                    <Hammer size={16} className="text-white" />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-gray-800/50 px-4 py-3">
                    <p className="text-base text-gray-300">
                      Of course! Let's explore the amazing world of space together! 🌎 Did you know that our solar system has 8 planets? Let me tell you about each one...
                    </p>
                  </div>
                </div>
                
                <div className="mb-4 flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800">
                    <Mic size={16} className="text-gray-400" />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-gray-800 px-4 py-3">
                    <p className="text-base text-gray-300">
                      Tell me more about Mars! Is it really red? 🔴
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                    <Hammer size={16} className="text-white" />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-gray-800/50 px-4 py-3">
                    <p className="text-base text-gray-300">
                      Yes! Mars looks red because it's covered in rust (iron oxide). It's like a giant rusty planet! It also has the biggest volcano in our solar system - Olympus Mons. Would you like to learn more cool facts about Mars? 🌟
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" fill="#f9fafb" preserveAspectRatio="none" className="h-12 w-full md:h-16 lg:h-20">
          <path d="M0,96L80,80C160,64,320,32,480,26.7C640,21,800,43,960,53.3C1120,64,1280,64,1360,64L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;