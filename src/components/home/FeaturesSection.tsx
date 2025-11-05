import React from 'react';
import { motion } from 'framer-motion';
import { Code, Type, BrainCircuit, Languages, Workflow, Keyboard, Mic, Shield } from 'lucide-react';

const features = [
  {
    icon: <Code size={24} />,
    title: 'Code Assistance',
    description: 'Get help with coding in multiple languages, debugging, and algorithm design with detailed explanations.',
  },
  {
    icon: <Type size={24} />,
    title: 'Writing Enhancement',
    description: 'Improve your writing with grammar corrections, style suggestions, and creative content generation.',
  },
  {
    icon: <BrainCircuit size={24} />,
    title: 'Knowledge Base',
    description: 'Access a vast repository of information across domains, from science to history and beyond.',
  },
  {
    icon: <Languages size={24} />,
    title: 'Multilingual Support',
    description: 'Communicate in Hindi, English, and other languages with seamless translation capabilities.',
  },
  {
    icon: <Workflow size={24} />,
    title: 'Contextual Memory',
    description: 'Vishwakarma remembers your conversation history to provide consistent, contextually relevant responses.',
  },
  {
    icon: <Keyboard size={24} />,
    title: 'Natural Interactions',
    description: 'Converse naturally with an AI that understands the nuances and context of human language.',
  },
  {
    icon: <Mic size={24} />,
    title: 'Voice Interface',
    description: 'Speak directly to Vishwakarma and receive spoken responses for a hands-free experience.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Privacy Focused',
    description: 'Your data stays private with our secure, encrypted system that prioritizes user confidentiality.',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features\" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            The Craftsmanship of <span className="text-primary">Vishwakarma AI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg text-gray-600"
          >
            Discover the powerful capabilities designed to transform how you work, learn, and create.
          </motion.p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <motion.a
            href="#pricing"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="btn btn-primary py-3 px-8 text-base"
          >
            Explore Pricing Plans
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;