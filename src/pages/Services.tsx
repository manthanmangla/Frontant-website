import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Database, 
  Cloud, 
  BarChart3, 
  ArrowRight, 
  Zap,
  Shield,
  Cpu,
  Network,
  Eye,
  Target,
  Workflow
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Brain,
      title: "AI-Powered Innovation",
      description: "Transform your business with cutting-edge artificial intelligence solutions designed for maximum impact and efficiency.",
      features: [
        "Machine Learning Model Development",
        "Natural Language Processing",
        "Computer Vision Solutions",
        "Predictive Analytics",
        "AI Strategy Consulting"
      ],
      color: "from-electric-blue/20 to-dark-blue/20"
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Build robust, scalable data pipelines that turn raw data into actionable business intelligence and insights.",
      features: [
        "Data Pipeline Architecture",
        "ETL/ELT Process Design",
        "Real-time Data Processing",
        "Data Quality Management",
        "Big Data Solutions"
      ],
      color: "from-purple-500/20 to-blue-500/20"
    },
    {
      icon: Cloud,
      title: "Cloud & Governance",
      description: "Secure, compliant cloud infrastructure with comprehensive data governance frameworks for enterprise-grade solutions.",
      features: [
        "Multi-Cloud Architecture",
        "Data Security & Privacy",
        "Compliance Management",
        "Infrastructure as Code",
        "Cloud Migration Services"
      ],
      color: "from-green-500/20 to-blue-500/20"
    },
    {
      icon: BarChart3,
      title: "Visualization and Reporting",
      description: "Interactive dashboards and intelligent reporting systems that provide clear insights for data-driven decision making.",
      features: [
        "Interactive Dashboards",
        "Custom Report Generation",
        "Real-time Analytics",
        "Business Intelligence Tools",
        "Mobile-First Visualization"
      ],
      color: "from-orange-500/20 to-red-500/20"
    }
  ];

  const additionalServices = [
    {
      icon: Zap,
      title: "AI Automation",
      description: "Streamline operations with intelligent automation solutions"
    },
    {
      icon: Shield,
      title: "AI Security",
      description: "Protect your AI systems with advanced security protocols"
    },
    {
      icon: Cpu,
      title: "MLOps",
      description: "End-to-end machine learning operations and deployment"
    },
    {
      icon: Network,
      title: "AI Integration",
      description: "Seamlessly integrate AI into existing business systems"
    },
    {
      icon: Eye,
      title: "AI Monitoring",
      description: "Continuous monitoring and optimization of AI performance"
    },
    {
      icon: Target,
      title: "AI Training",
      description: "Comprehensive training programs for your teams"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Assessment",
      description: "We analyze your current infrastructure and identify AI opportunities"
    },
    {
      step: "02", 
      title: "Strategy Development",
      description: "Create a tailored AI roadmap aligned with your business objectives"
    },
    {
      step: "03",
      title: "Implementation",
      description: "Deploy cutting-edge AI solutions with minimal disruption"
    },
    {
      step: "04",
      title: "Optimization & Support",
      description: "Continuous monitoring, optimization, and 24/7 technical support"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-slate-900" />
          <motion.div
            className="absolute top-1/3 left-1/3 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 6,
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
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Comprehensive AI solutions designed to transform your business and unlock the full potential of your data
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass-effect p-8 rounded-3xl hover:shadow-[0_0_40px_rgba(0,255,255,0.3)] transition-all duration-300 group"
              >
                <div className={`mb-6 p-4 rounded-2xl bg-gradient-to-r ${service.color} w-fit group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-12 w-12 text-electric-blue" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-electric-blue transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-electric-blue rounded-full" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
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
              <span className="gradient-text">Additional</span> Capabilities
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Explore our extended range of AI services designed to meet every aspect of your digital transformation journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-effect p-6 rounded-2xl hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-300 group"
              >
                <div className="mb-4 p-3 rounded-full bg-electric-blue/10 w-fit group-hover:bg-electric-blue/20 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-electric-blue group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-electric-blue transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Our <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A proven methodology that ensures successful AI implementation and delivers measurable business results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="glass-effect p-6 rounded-2xl hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all duration-300 group">
                  <div className="text-4xl font-bold gradient-text mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-electric-blue transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {step.description}
                  </p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-electric-blue to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">Get Started</span>?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
              Let's discuss how our AI services can transform your business and drive unprecedented growth
            </p>
            <Link
              to="/contact"
              className="btn-glow px-8 py-4 rounded-full text-lg font-medium text-electric-blue hover:text-white transition-all duration-300 inline-flex items-center space-x-2 group"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;