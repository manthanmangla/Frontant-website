import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Database, Shield, BarChart3, Zap, Target, Users } from 'lucide-react';


// --- ElectricityText Component ---
const electricityWords = [
  "AI",
  "Intelligence",
  "Automation",
  "Data Insight",
  "Smart Systems",
  "Cognitive Tech"
];

const ElectricityText: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Glitch effect before changing word
    timeoutRef.current = setTimeout(() => setGlitch(true), 1700);
    // Change word after glitch
    const changeTimeout = setTimeout(() => {
      setGlitch(false);
      setIndex((prev) => (prev + 1) % electricityWords.length);
    }, 2000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      clearTimeout(changeTimeout);
    };
  }, [index]);

  return (
    <span className={`relative inline-block electricity-text${glitch ? " glitch" : ""}`}>
      {electricityWords[index]}
      {/* Inline style for glitch/electricity effect */}
      <style>{`
        .electricity-text {
          color: #00ffff;
          text-shadow:
            0 0 8px #00ffff,
            0 0 2px #fff,
            0 0 16px #00ffff;
          transition: color 0.2s;
        }
        .electricity-text.glitch {
          animation: glitch-electricity 0.18s linear 3;
        }
        @keyframes glitch-electricity {
          0% {
            transform: translate(0,0) skewX(0deg) scale(1);
            color: #00ffff;
            filter: blur(0px);
            text-shadow: 0 0 8px #00ffff, 0 0 2px #fff, 0 0 16px #00ffff;
          }
          10% {
            transform: translate(-2px,1px) skewX(-5deg) scale(1.04);
            color: #fff;
            filter: blur(1px);
            text-shadow: 0 0 12px #fff, 0 0 8px #00e6e6;
          }
          20% {
            transform: translate(2px,-1px) skewX(5deg) scale(0.98);
            color: #00e6e6;
            filter: blur(0.5px);
            text-shadow: 0 0 16px #00e6e6, 0 0 8px #fff;
          }
          30% {
            transform: translate(-1px,2px) skewX(-3deg) scale(1.03);
            color: #00ffff;
            filter: blur(1.5px);
            text-shadow: 0 0 20px #00ffff, 0 0 8px #00bfff;
          }
          40% {
            transform: translate(1px,-2px) skewX(3deg) scale(1.01);
            color: #00bfff;
            filter: blur(0.5px);
            text-shadow: 0 0 12px #00bfff, 0 0 8px #fff;
          }
          50% {
            transform: translate(-2px,1px) skewX(-2deg) scale(1.05);
            color: #fff;
            filter: blur(2px);
            text-shadow: 0 0 24px #fff, 0 0 8px #00ffff;
          }
          60% {
            transform: translate(2px,-1px) skewX(2deg) scale(0.97);
            color: #00ffff;
            filter: blur(0.5px);
            text-shadow: 0 0 16px #00ffff, 0 0 8px #00e6e6;
          }
          70% {
            transform: translate(-1px,2px) skewX(-1deg) scale(1.02);
            color: #00e6e6;
            filter: blur(1px);
            text-shadow: 0 0 20px #00e6e6, 0 0 8px #fff;
          }
          80% {
            transform: translate(1px,-2px) skewX(1deg) scale(1.01);
            color: #00bfff;
            filter: blur(0.5px);
            text-shadow: 0 0 12px #00bfff, 0 0 8px #fff;
          }
          90% {
            transform: translate(0,0) skewX(0deg) scale(1);
            color: #00ffff;
            filter: blur(0px);
            text-shadow: 0 0 8px #00ffff, 0 0 2px #fff, 0 0 16px #00ffff;
          }
          100% {
            transform: translate(0,0) skewX(0deg) scale(1);
            color: #00ffff;
            filter: blur(0px);
            text-shadow: 0 0 8px #00ffff, 0 0 2px #fff, 0 0 16px #00ffff;
          }
        }
      `}</style>
    </span>
  );
};
// --- End ElectricityText ---

const Home: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: "D4 Assessment",
      description: "Comprehensive AI readiness evaluation to identify opportunities and optimize your data strategy.",
    },
    {
      icon: Zap,
      title: "Deploy Personalized AI",
      description: "Custom AI solutions tailored to your specific business needs and operational requirements.",
    },
    {
      icon: Database,
      title: "Smart Data Engineering",
      description: "Intelligent data pipeline design and implementation for seamless data flow and processing.",
    },
    {
      icon: Shield,
      title: "Data Governance",
      description: "Robust security frameworks and compliance solutions to protect your valuable data assets.",
    },
  ];

  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" },
    { number: "50+", label: "AI Models Deployed" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-slate-900" />
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-dark-blue/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">Empowering Business</span>
              <br />
              <span className="text-white">
                With <ElectricityText />
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Unlock the full potential of your data with AI-driven solutions that streamline operations and accelerate success
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="btn-glow px-8 py-4 rounded-full text-lg font-medium text-electric-blue hover:text-white transition-all duration-300 flex items-center space-x-2 group"
              >
                <span>Get Started</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 rounded-full text-lg font-medium text-gray-300 hover:text-electric-blue transition-colors duration-300 border border-gray-600 hover:border-electric-blue"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Innovation and Scale Section */}
      <section className="py-16 bg-gradient-to-br from-black via-gray-900 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 gradient-text"
          >
            Innovation and Scale for Business
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-semibold mb-4 text-white"
          >
            AI-Powered Innovation
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-2"
          >
            “Transforming businesses with cutting-edge AI solutions”
          </motion.p>
        </div>
      </section>

      {/* D4 Assessment, Smart Data Engineering, Data Management */}
      <section className="py-16 bg-black/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl text-center"
            >
              <h4 className="text-xl font-bold mb-3 gradient-text">D4 assessment to identify automation use cases</h4>
              <p className="text-gray-400 mb-2">
                Design and Deploy personalized AI using D4-XAI suite<br />
                Scale and Maintain AI business processes
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl text-center"
            >
              <h4 className="text-xl font-bold mb-3 gradient-text">Smart Data Engineering</h4>
              <p className="text-gray-400 mb-2">
                Optimizing, structuring, and managing data for AI-driven success.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl text-center"
            >
              <h4 className="text-xl font-bold mb-3 gradient-text">Data Management and Governance</h4>
              <ul className="text-gray-400 space-y-1 text-base">
                <li>Scalable Data and Cloud Solutions</li>
                <li>Data Analytics and Visualization</li>
                <li>Secured and reliable data</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 bg-gradient-to-br from-black via-gray-900 to-slate-900">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 gradient-text"
          >
            About Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-300 mb-6"
          >
            We are a Data First Company based in the US and India helping customers accelerate their Digital Transformation Journey and turn data into insights by connecting systems and data sources.
            <br /><br />
            We unravel complex data by rapidly building applications to reveal powerful insights and automate processes.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h4 className="text-xl font-bold mb-2 gradient-text">Mission</h4>
              <p className="text-gray-400">
                Our mission is to empower businesses by transforming data into intelligent, actionable solutions through advanced AI.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h4 className="text-xl font-bold mb-2 gradient-text">Vision</h4>
              <p className="text-gray-400">
                Our vision is to become a global leader to create a world where data and AI seamlessly drive innovation and sustainable growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project on Mind CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Have a <span className="gradient-text">Project</span> on mind?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-400 mb-8"
          >
            We can help you bring your ideas to life. Let’s talk about what we can build and raise together.
          </motion.p>
          <Link
            to="/contact"
            className="btn-glow px-8 py-4 rounded-full text-lg font-medium text-electric-blue hover:text-white transition-all duration-300 inline-flex items-center space-x-2 group"
          >
            <span>Connect with us!</span>
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>

      {/* Assurance Section */}
      <section className="py-16 bg-gradient-to-r from-electric-blue/5 to-dark-blue/5">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Let us together build a <span className="gradient-text">flourishing business</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-400 mb-8"
          >
            When connected with us, you aren’t growing your business alone. We have your back and put in our best to contribute to the growth of your entire team and organization. So, if you are looking for the right agency that’ll help you build and optimize your business and bring in more conversions and revenue, we are right here!
          </motion.p>
        </div>
      </section>

      {/* Trusted Partners Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Your <span className="gradient-text">Trusted Partners</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-400 mb-8"
          >
            Highly Motivated Team with Innovative Ideas<br />
            We love what we do and therefore come up with the best possible solutions to help you set and grow quickly. We are your trusted partners you can count on.
          </motion.p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">AI-Powered Innovation</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Transform your business with our comprehensive suite of AI solutions designed for the modern enterprise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass-effect p-6 rounded-2xl hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all duration-300 group"
              >
                <div className="mb-4 p-3 rounded-full bg-electric-blue/10 w-fit group-hover:bg-electric-blue/20 transition-colors duration-300">
                  <feature.icon className="h-8 w-8 text-electric-blue group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-electric-blue transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-electric-blue/5 to-dark-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">Transform</span> Your Business?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
              Let's discuss how our AI solutions can drive your success forward
            </p>
            <Link
              to="/contact"
              className="btn-glow px-8 py-4 rounded-full text-lg font-medium text-electric-blue hover:text-white transition-all duration-300 inline-flex items-center space-x-2 group"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;