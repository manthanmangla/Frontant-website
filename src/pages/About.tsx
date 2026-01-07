import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Target, Eye, Users, Award, ArrowRight, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "To democratize AI technology and make it accessible to businesses of all sizes, enabling them to harness the power of data-driven insights for sustainable growth and competitive advantage.",
    },
    {
      icon: Eye,
      title: "Vision",
      description: "To be the leading catalyst in the AI transformation journey, creating a future where intelligent automation and human creativity work in perfect harmony to solve complex business challenges.",
    },
  ];

  const team = [
    {
      name: "Dr. Rajesh Shah",
      role: "Chief Executive Officer",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "AI Research Pioneer with 15+ years in machine learning",
    },
    {
      name: "Sarah Chen",
      role: "Head of AI Engineering",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "Former Google AI researcher specializing in NLP",
    },
    {
      name: "Marcus Johnson",
      role: "Data Science Director",
      image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "Expert in big data analytics and cloud architecture",
    },
    {
      name: "Elena Rodriguez",
      role: "AI Strategy Consultant",
      image: "https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "Business transformation specialist with AI focus",
    },
  ];

  const achievements = [
    "50+ successful AI implementations",
    "98% client satisfaction rate",
    "Award-winning innovation in AI",
    "24/7 dedicated support team",
    "Certified AI security protocols",
    "ISO 27001 compliant operations",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-slate-900" />
          <motion.div
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">D4-XAI</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Pioneering the future of artificial intelligence with innovative solutions that transform businesses and empower human potential
            </p>
          </motion.div>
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
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all duration-300 group"
            >
              <div className="mb-6 p-4 rounded-full bg-electric-blue/10 w-fit group-hover:bg-electric-blue/20 transition-colors duration-300">
                <Target className="h-10 w-10 text-electric-blue group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-electric-blue transition-colors duration-300">
                Mission
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                Our mission is to empower businesses by transforming data into intelligent, actionable solutions through advanced AI.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-effect p-8 rounded-2xl hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all duration-300 group"
            >
              <div className="mb-6 p-4 rounded-full bg-electric-blue/10 w-fit group-hover:bg-electric-blue/20 transition-colors duration-300">
                <Eye className="h-10 w-10 text-electric-blue group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-electric-blue transition-colors duration-300">
                Vision
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                Our vision is to become a global leader to create a world where data and AI seamlessly drive innovation and sustainable growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project in Mind Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-effect p-12 rounded-3xl text-center hover:shadow-[0_0_40px_rgba(0,255,255,0.3)] transition-all duration-300"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Have a <span className="gradient-text">Project</span> on Mind?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
              Let's collaborate to bring your AI vision to life with cutting-edge technology and expert guidance
            </p>
            <Link
              to="/contact"
              className="btn-glow px-8 py-4 rounded-full text-lg font-medium text-electric-blue hover:text-white transition-all duration-300 inline-flex items-center space-x-2 group"
            >
              <span>Let's Discuss</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Assurance Section */}
      <section className="py-20 bg-gradient-to-r from-electric-blue/5 to-dark-blue/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Let us together build a <span className="gradient-text">flourishing business</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Your success is our commitment. We partner with you every step of the way to ensure your AI transformation delivers exceptional results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 bg-black/30 p-4 rounded-lg hover:bg-black/50 transition-colors duration-300"
              >
                <CheckCircle className="h-6 w-6 text-electric-blue flex-shrink-0" />
                <span className="text-gray-300">{achievement}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">Trusted Partners</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Meet the brilliant minds behind D4-XAI's innovative solutions and groundbreaking AI implementations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass-effect p-6 rounded-2xl text-center hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all duration-300 group"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-electric-blue/30 group-hover:border-electric-blue transition-colors duration-300"
                  />
                  <div className="absolute inset-0 w-24 h-24 rounded-full mx-auto bg-electric-blue/10 group-hover:bg-electric-blue/20 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-electric-blue transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-electric-blue font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;