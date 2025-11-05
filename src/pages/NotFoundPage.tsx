import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hammer, Home } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="flex justify-center">
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, -45, 0, 45, 0] }}
            transition={{ 
              repeat: Infinity,
              repeatType: "loop",
              duration: 5,
              ease: "easeInOut"
            }}
          >
            <Hammer size={64} className="text-primary" />
          </motion.div>
        </div>
        
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="block">404</span>
          <span className="block text-primary">Page Not Found</span>
        </h1>
        
        <p className="mt-4 text-lg text-gray-600">
          The divine architect couldn't locate this page in the cosmic blueprints.
        </p>
        
        <div className="mt-10">
          <Link
            to="/"
            className="btn btn-primary inline-flex items-center py-3 px-6"
          >
            <Home size={18} className="mr-2" />
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;