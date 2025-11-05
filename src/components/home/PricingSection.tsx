import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingSection: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Free',
      description: 'Basic access for personal projects',
      monthlyPrice: 0,
      annualPrice: 0,
      features: [
        'Up to 100 messages per day',
        'Basic code assistance',
        'Standard response time',
        'English language support',
        'Community support'
      ],
      buttonText: 'Start Free',
      buttonLink: '/register',
      highlighted: false
    },
    {
      name: 'Pro',
      description: 'Ideal for professionals and creators',
      monthlyPrice: 19.99,
      annualPrice: 16.99,
      features: [
        'Unlimited messages',
        'Advanced code and writing assistance',
        'Priority response time',
        'Multi-language support (Hindi & English)',
        'Voice input and output',
        'Email support within 24 hours'
      ],
      buttonText: 'Get Pro',
      buttonLink: '/register',
      highlighted: true
    },
    {
      name: 'Enterprise',
      description: 'Custom solutions for organizations',
      monthlyPrice: null,
      annualPrice: null,
      customPrice: 'Custom',
      features: [
        'Everything in Pro',
        'Custom AI model training',
        'API access',
        'Team collaboration features',
        'SSO and advanced security',
        'Dedicated account manager',
        '24/7 priority support'
      ],
      buttonText: 'Contact Sales',
      buttonLink: '#contact',
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Choose Your <span className="text-primary">Divine Plan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-lg text-gray-600"
          >
            Select the perfect plan to empower your creative and productive journey.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <div className="inline-flex items-center rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                !isAnnual ? 'bg-white shadow-sm' : 'text-gray-500'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                isAnnual ? 'bg-white shadow-sm' : 'text-gray-500'
              }`}
            >
              Annual <span className="text-xs text-green-500">(Save 15%)</span>
            </button>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index + 0.3 }}
              viewport={{ once: true }}
              className={`rounded-xl ${
                plan.highlighted
                  ? 'relative bg-white shadow-xl ring-2 ring-primary'
                  : 'bg-white shadow-lg'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="p-6">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-1 text-gray-600">{plan.description}</p>
                
                <div className="mt-6">
                  {plan.customPrice ? (
                    <span className="text-4xl font-bold">{plan.customPrice}</span>
                  ) : (
                    <>
                      <span className="text-4xl font-bold">
                        ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-gray-600">/month</span>
                      {isAnnual && (
                        <span className="ml-2 text-xs text-green-600">
                          Billed annually
                        </span>
                      )}
                    </>
                  )}
                </div>
                
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check size={18} className="mr-2 flex-shrink-0 text-green-500" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8">
                  <Link
                    to={plan.buttonLink}
                    className={`block w-full rounded-lg py-3 text-center font-medium ${
                      plan.highlighted
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {plan.buttonText}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 rounded-lg bg-gray-100 p-6 text-center"
        >
          <div className="flex items-center justify-center space-x-2">
            <HelpCircle size={20} className="text-gray-500" />
            <span className="text-lg font-medium">Need help choosing the right plan?</span>
          </div>
          <p className="mt-2 text-gray-600">
            Contact our team for a personalized consultation.
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center text-primary hover:underline"
          >
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;