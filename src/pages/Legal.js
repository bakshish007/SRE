import React, { useEffect } from 'react';
const Legal = ({ title }) => {
  useEffect(() => { document.title = title + ' | Shree Radhe Engineers'; }, [title]);
  return (<div className="min-h-screen pt-28 pb-16 bg-white"><div className="container-custom max-w-3xl">
    <h1 className="text-4xl font-display font-bold mb-6">{title}</h1>
    <p className="text-gray-600 leading-relaxed mb-4">Shree Radhe Engineers, Kapurthala, Punjab. Enquiry details shared through this website, email or WhatsApp are used only to respond to your enquiry and prepare quotations.</p>
    <p className="text-gray-600 leading-relaxed">For any question, contact <a className="text-primary-600" href="mailto:er.shreeradhe@gmail.com">er.shreeradhe@gmail.com</a> or <a className="text-primary-600" href="tel:+918847518402">+91 88475-18402</a>. Product availability, pricing and delivery are confirmed in our written quotation.</p>
  </div></div>);
};
export default Legal;
