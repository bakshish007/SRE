import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Globe,
  MessageCircle,
  Building,
  Users,
  Headphones,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Contact = () => {
  React.useEffect(() => { document.title = 'Contact | Shree Radhe Engineers, Kapurthala'; }, []);
  const contactInfo = [
    {
      icon: Building,
      title: 'Head Office',
      details: [
        'SHREE RADHE ENGINEERS',
        'Dubey niwas near chinnmastika dham mandir',
        'narotam vihar (Sant Pura), Kapurthala Punjab - 144601'
      ]
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: [
        'Main Office: +91 88475-18402',
        'Technical Head: +91 98766-74972',
        'GST No: 03IHAPD3469R1ZY'
      ]
    },
    {
      icon: Mail,
      title: 'Email Addresses',
      details: [
        'General: er.shreeradhe@gmail.com',
        'Technical: er.amarshreeradhe24@gmail.com'
      ]
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: [
        'Monday - Friday: 9:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 2:00 PM',
        'Sunday: Closed'
      ]
    }
  ];

  const departments = [
    {
      icon: Users,
      name: 'Sales Department',
      description: 'Product inquiries, quotations, and order processing',
      contact: 'er.shreeradhe@gmail.com',
      phone: '+91 88475-18402',
      head: 'Sales Team'
    },
    {
      icon: Headphones,
      name: 'Technical Support',
      description: 'Installation guidance, troubleshooting, and maintenance',
      contact: 'er.amarshreeradhe24@gmail.com',
      phone: '+91 98766-74972',
      head: 'Amar Chand'
    },
    {
      icon: Building,
      name: 'Administration',
      description: 'General inquiries, partnerships, and business development',
      contact: 'er.shreeradhe@gmail.com',
      phone: '+91 88475-18402',
      head: 'Administration Team'
    }
  ];

  const locations = [
    {
      name: 'Kapurthala Office',
      type: 'Head Office',
      address: 'Dubey niwas near chinnmastika dham mandir, narotam vihar (Sant Pura), Kapurthala Punjab - 144601',
      phone: '+91 88475-18402',
      services: ['Sales', 'Technical Support', 'Administration']
    }
  ];

  const faqs = [
    {
      question: 'What are your delivery timelines?',
      answer: 'Standard products are typically delivered within 2-3 weeks. Custom solutions may take 4-6 weeks depending on specifications.'
    },
    {
      question: 'Do you provide installation services?',
      answer: 'Yes, we provide complete installation and commissioning services through our certified technical team.'
    },
    {
      question: 'What warranty do you offer?',
      answer: 'All our products come with manufacturer warranty ranging from 1-3 years depending on the product category.'
    },
    {
      question: 'Do you serve clients outside India?',
      answer: 'Currently, we primarily serve the Indian market, but we can discuss international requirements on a case-by-case basis.'
    }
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
              Contact <span className="text-gradient">Us</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Get in touch with our expert team for all your electrical and electronics solution needs. 
              We're here to help you find the perfect solutions for your requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+918847518402"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4 inline-flex items-center group"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Now
              </motion.a>
              <motion.a
                href="mailto:er.shreeradhe@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-gray-900 inline-flex items-center"
              >
                <Mail className="mr-2 w-5 h-5" />
                Send Email
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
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
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Multiple ways to reach us for all your electrical and electronics solution needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-8 text-left group"
              >
                <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
              Find <span className="text-gradient">Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visit our offices across India for personalized consultation and support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="card overflow-hidden"
            >
              <div className="h-96 bg-gray-200 relative">
                {/* Google Maps Embed */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.420237757301!2d75.36907694179143!3d31.37497421200749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a498aa907c721%3A0x8fc33d14fa1e3ec5!2sSHREE%20RADHE%20ENGINEERS!5e0!3m2!1sen!2sin!4v1755847438205!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SHREE RADHE ENGINEERS Location"
                  className="absolute inset-0"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-2">
                  Head Office Location
                </h3>
                <p className="text-gray-600 mb-4">
                  Easily accessible by road transport. Located near chinnmastika dham mandir.
                </p>
                <motion.a
                  href="https://maps.app.goo.gl/MGY5D8fWq7UwekiFA"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary inline-flex items-center"
                >
                  <Globe className="mr-2 w-4 h-4" />
                  Get Directions
                </motion.a>
              </div>
            </motion.div>

            {/* Office Locations */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {locations.map((location, index) => (
                <div key={location.name} className="card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-display font-semibold text-gray-900 mb-1">
                        {location.name}
                      </h3>
                      <span className="text-sm text-primary-600 font-medium">
                        {location.type}
                      </span>
                    </div>
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <Building className="w-6 h-6 text-primary-600" />
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-left">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 text-sm leading-relaxed">{location.address}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{location.phone}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      {location.services.map((service) => (
                        <span
                          key={service}
                          className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Departments</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect directly with the right team for your specific needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-8 text-center group"
              >
                <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <dept.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">
                  {dept.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {dept.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="w-4 h-4 text-primary-500" />
                    <a 
                      href={`mailto:${dept.contact}`}
                      className="text-sm text-primary-600 hover:text-primary-700"
                    >
                      {dept.contact}
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4 text-primary-500" />
                    <a 
                      href={`tel:${dept.phone}`}
                      className="text-sm text-primary-600 hover:text-primary-700"
                    >
                      {dept.phone}
                    </a>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500">
                  Department Head: <span className="font-medium">{dept.head}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quick answers to common questions about our products and services.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-semibold text-gray-900 mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <CheckCircle className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Our team is standing by to help you find the perfect electrical and electronics solutions. 
              Contact us today for expert consultation and competitive pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+918847518402"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center group"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="mailto:er.shreeradhe@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center"
              >
                <Mail className="mr-2 w-5 h-5" />
                Send Email
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
