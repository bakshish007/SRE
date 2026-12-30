import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Eye, 
  Award, 
  Users, 
  CheckCircle,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

const About = () => {
  React.useEffect(() => { document.title = 'About Us | Shree Radhe Engineers, Kapurthala'; }, []);



  const values = [
    {
      icon: Shield,
      title: 'Reliability',
      description: 'We deliver consistent, dependable solutions that our clients can trust for their critical operations.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do, from product quality to customer service.'
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'We build long-term relationships based on mutual trust, respect, and shared success.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We embrace new technologies and innovative approaches to solve complex industrial challenges.'
    }
  ];

  const certifications = [
    { name: 'GST Registered', description: 'GST No: 03IHAPD3469R1ZY' },
    { name: 'Technical Expertise', description: 'Electrical & Electronics' },
    { name: 'Quality Service', description: 'Reliable Solutions' },
    { name: 'Local Presence', description: 'Punjab Based Company' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
                         <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
               About <span className="text-gradient">SHREE RADHE ENGINEERS</span>
             </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              For over 15 years, we've been at the forefront of electrical and electronics solutions, 
              serving as a trusted partner providing all types of electrical and electronics solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Mission */}
                         <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.6 }}
               viewport={{ once: true }}
               className="space-y-6 text-left"
             >
               <div className="flex items-center space-x-4 mb-6">
                 <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
                   <Target className="w-6 h-6 text-white" />
                 </div>
                 <h2 className="text-3xl font-display font-bold text-gray-900">Our Mission</h2>
               </div>
               <p className="text-lg text-gray-600 leading-relaxed text-left">
                 To provide world-class electrical and electronics solutions that enhance the efficiency, 
                 safety, and reliability of electrical systems. We are committed to 
                 delivering exceptional value through our expertise in electrical engineering 
                 and our deep understanding of electronics requirements.
               </p>
               <div className="space-y-3">
                 {[
                   'Deliver premium quality electrical and electronics solutions',
                   'Maintain the highest safety and reliability standards',
                   'Provide exceptional customer service and support',
                   'Foster long-term partnerships with clients'
                 ].map((item, index) => (
                   <div key={index} className="flex items-center space-x-3">
                     <CheckCircle className="w-5 h-5 text-primary-500" />
                     <span className="text-gray-700">{item}</span>
                   </div>
                 ))}
               </div>
             </motion.div>

            {/* Vision */}
                         <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.6 }}
               viewport={{ once: true }}
               className="space-y-6 text-left"
             >
               <div className="flex items-center space-x-4 mb-6">
                 <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                   <Eye className="w-6 h-6 text-white" />
                 </div>
                 <h2 className="text-3xl font-display font-bold text-gray-900">Our Vision</h2>
               </div>
               <p className="text-lg text-gray-600 leading-relaxed text-left">
                 To be the most trusted and preferred partner for electrical and electronics solutions 
                 in Punjab and across India, recognized for our expertise, reliability, and commitment to 
                 excellence. We envision a future where our solutions contribute to the 
                 modernization and advancement of electrical infrastructure.
               </p>
               <div className="bg-gray-50 rounded-xl p-6">
                 <h3 className="font-semibold text-gray-900 mb-4">Key Focus Areas</h3>
                 <div className="grid grid-cols-2 gap-4">
                   {[
                     'Electrical Systems',
                     'Electronics Solutions',
                     'Installation Services',
                     'Technical Support'
                   ].map((area, index) => (
                     <div key={index} className="flex items-center space-x-2">
                       <Globe className="w-4 h-4 text-primary-500" />
                       <span className="text-sm text-gray-700">{area}</span>
                     </div>
                   ))}
                 </div>
               </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our decisions and shape our culture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-8 text-center group"
              >
                <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>





      {/* Certifications */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Certifications & <span className="text-gradient">Recognition</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our commitment to quality and excellence is recognized by leading industry bodies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center"
              >
                <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {cert.description}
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
