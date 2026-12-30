import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calculator,
  Send,
  User,
  Briefcase,
  ArrowRight,
  CheckCircle,
  Phone,
  Mail,
  FileText,
  MessageCircle
} from 'lucide-react';

const Quote = () => {
  const [searchParams] = useSearchParams();
  const requestedProduct = searchParams.get('product') || '';
  React.useEffect(() => { document.title = 'Request a Quote | Shree Radhe Engineers'; }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    inquiryType: 'quote',
    productCategory: '',
    product: requestedProduct,
    quantity: '',
    deliveryLocation: '',
    message: '',
    projectDetails: '',
    timeline: '',
    budget: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = ['Quotation request - Shree Radhe Engineers','Name: '+formData.name,'Company: '+formData.company,'Phone: '+formData.phone,'Email: '+formData.email,'Product: '+(formData.product||formData.productCategory),'Quantity: '+formData.quantity,'Delivery location: '+formData.deliveryLocation,'Requirement: '+formData.message];
    window.open('https://wa.me/918847518402?text='+encodeURIComponent(lines.join('\n')),'_blank');
  };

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
            <Calculator className="w-16 h-16 mx-auto mb-6 text-primary-400" />
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Request a <span className="text-gradient">Quote</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Get a detailed quote for your electrical and electronics solution needs. 
              Fill out the form below and our expert team will provide you with competitive pricing within 24 hours.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+918847518402"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-gray-900 inline-flex items-center"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call for Urgent Quotes
              </motion.a>
              <motion.a
                href="mailto:er.shreeradhe@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg px-8 py-4 inline-flex items-center group"
              >
                <Mail className="mr-2 w-5 h-5" />
                Email Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quote Request Form */}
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
              Quote Request <span className="text-gradient">Form</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Provide us with your project details and requirements. Our technical team will analyze your needs and provide a comprehensive quote.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="card p-8 lg:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Personal Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-display font-semibold text-gray-900 mb-4 flex items-center">
                    <User className="mr-2 w-5 h-5 text-primary-500" />
                    Personal Information
                  </h3>
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your company name"
                    />
                  </div>
                </div>

                {/* Project Information */}
                <div className="space-y-6">
                  <h3 className="text-xl font-display font-semibold text-gray-900 mb-4 flex items-center">
                    <Briefcase className="mr-2 w-5 h-5 text-primary-500" />
                    Project Information
                  </h3>

                  <div>
                    <label htmlFor="inquiryType" className="block text-sm font-medium text-gray-700 mb-2">
                      Inquiry Type *
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      required
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="quote">Request Quote</option>
                      <option value="technical">Technical Support</option>
                      <option value="general">General Inquiry</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="productCategory" className="block text-sm font-medium text-gray-700 mb-2">
                      Product Category *
                    </label>
                    <select
                      id="productCategory"
                      name="productCategory"
                      required
                      value={formData.productCategory}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select a category</option>
                      <option value="roxtec">Cable Sealing (Roxtec)</option>
                      <option value="danfoss">Pressure Systems (Danfoss)</option>
                      <option value="beck">Differential Switches (Beck)</option>
                      <option value="daspass">Heater Elements (Daspass)</option>
                      <option value="custom">Custom Solution</option>
                      <option value="multiple">Multiple Categories</option>
                    </select>
                  </div>

                  <div><label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">Product / Model</label><input id="product" name="product" value={formData.product} onChange={handleInputChange} placeholder="e.g. Danfoss KP79" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" /></div>
                  <div><label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">Quantity</label><input id="quantity" name="quantity" value={formData.quantity} onChange={handleInputChange} placeholder="e.g. 100 Nos" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" /></div>
                  <div><label htmlFor="deliveryLocation" className="block text-sm font-medium text-gray-700 mb-2">Delivery Location</label><input id="deliveryLocation" name="deliveryLocation" value={formData.deliveryLocation} onChange={handleInputChange} placeholder="City / Depot" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" /></div>
                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                      Project Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select timeline</option>
                      <option value="urgent">Urgent (Within 1 week)</option>
                      <option value="1-2weeks">1-2 weeks</option>
                      <option value="1month">Within 1 month</option>
                      <option value="3months">Within 3 months</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-50k">Under ₹50,000</option>
                      <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                      <option value="1l-5l">₹1,00,000 - ₹5,00,000</option>
                      <option value="5l-10l">₹5,00,000 - ₹10,00,000</option>
                      <option value="above-10l">Above ₹10,00,000</option>
                      <option value="discuss">Prefer to discuss</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="space-y-6 mb-8">
                <div>
                  <label htmlFor="projectDetails" className="block text-sm font-medium text-gray-700 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="projectDetails"
                    name="projectDetails"
                    required
                    rows={4}
                    value={formData.projectDetails}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-vertical"
                    placeholder="Please describe your project requirements, specifications, quantities, and any specific needs..."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-vertical"
                    placeholder="Any additional information or questions..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary-lg inline-flex items-center group"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Submit Quote Request
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <p className="text-sm text-gray-500 mt-4">
                  We'll respond to your quote request within 24 hours during business days.
                </p>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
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
              Why Choose <span className="text-gradient">Our Quotes</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide transparent, competitive pricing with detailed breakdowns and expert recommendations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'Accurate Pricing',
                description: 'Detailed quotes based on exact specifications and current market rates.'
              },
              {
                icon: FileText,
                title: 'Transparent Breakdown',
                description: 'Clear itemization of costs with no hidden fees or surprise charges.'
              },
              {
                icon: Phone,
                title: 'Expert Consultation',
                description: 'Technical guidance to help you choose the right solutions for your needs.'
              },
              {
                icon: MessageCircle,
                title: 'Quick Response',
                description: 'Professional quotes delivered within 24 hours of your request.'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center group"
              >
                <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-display font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <Calculator className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              For urgent quote requests or technical consultations, contact our team directly. 
              We're here to help you find the perfect solutions for your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="tel:+918847518402"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center group"
              >
                <Phone className="mr-2 w-5 h-5" />
                Call Now: +91 88475-18402
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="mailto:er.shreeradhe@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center"
              >
                <Mail className="mr-2 w-5 h-5" />
                Email: er.shreeradhe@gmail.com
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Quote;
