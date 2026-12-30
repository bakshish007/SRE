import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Gauge, 
  Zap, 
  Thermometer,
  CheckCircle,
  Star,
  ArrowRight,
  Filter,
  Search,
  ExternalLink,
  Award,
  Train
} from 'lucide-react';

const Products = () => {
  React.useEffect(() => { document.title = 'Roxtec, Danfoss, Beck & Daspass Products | Shree Radhe Engineers'; }, []);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Products', icon: Shield },
    { id: 'roxtec', name: 'Cable Sealing', icon: Shield },
    { id: 'danfoss', name: 'Pressure Systems', icon: Gauge },
    { id: 'beck', name: 'Differential Switches', icon: Zap },
    { id: 'daspass', name: 'Heater Elements', icon: Thermometer },
    { id: 'railway', name: 'Railway Components', icon: Train }
  ];

  const products = [
    // Roxtec Products
    {
      id: 1,
      category: 'roxtec',
      brand: 'Roxtec',
      name: 'Cable Transit Systems',
      model: 'RG Series',
      description: 'Premium cable and pipe sealing solutions for critical infrastructure applications.',
      features: [
        'Fire-resistant sealing',
        'Water and gas tight',
        'Easy installation',
        'Maintenance-free operation'
      ],
      applications: [
        'Railway stations',
        'Power plants',
        'Industrial facilities',
        'Marine applications'
      ],
      tags: ['OEM Certified', 'Used in Indian Railways', 'Fire Rated'],
      image: '/images/products/roxtec/cable%20transit%20systems.png',
      rating: 4.9,
      price: 'Contact for Quote'
    },
    {
      id: 2,
      category: 'roxtec',
      brand: 'Roxtec',
      name: 'Multidiameter Seals',
      model: 'RM Series',
      description: 'Flexible sealing solutions for multiple cable diameters in single transit.',
      features: [
        'Multiple cable sizes',
        'Expandable design',
        'Chemical resistance',
        'Long service life'
      ],
      applications: [
        'Control rooms',
        'Electrical panels',
        'Junction boxes',
        'Cable management'
      ],
      tags: ['OEM Certified', 'Versatile', 'Chemical Resistant'],
      image: '/images/products/roxtec/multi%20diameter%20seals.png',
      rating: 4.8,
      price: 'Contact for Quote'
    },

    // Danfoss Products
    {
      id: 3,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Pressure Transmitters',
      model: 'MBS Series',
      description: 'High-precision pressure measurement for industrial and railway applications.',
      features: [
        'High accuracy ±0.25%',
        'Wide pressure range',
        'Digital display',
        'Multiple output signals'
      ],
      applications: [
        'Hydraulic systems',
        'Pneumatic systems',
        'Process monitoring',
        'Safety systems'
      ],
      tags: ['OEM Certified', 'High Precision', 'Railway Approved'],
      image: '/images/products/danfoss/aks-3000-pressure-sensors.png',
      rating: 4.9,
      price: 'Contact for Quote'
    },
    {
      id: 4,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Pressure Switches',
      model: 'RT Series',
      description: 'Reliable pressure switches for critical control applications.',
      features: [
        'Adjustable set points',
        'Robust construction',
        'Wide temperature range',
        'Long operational life'
      ],
      applications: [
        'Compressor control',
        'Pump protection',
        'System monitoring',
        'Safety interlocks'
      ],
      tags: ['OEM Certified', 'Reliable', 'Industrial Grade'],
      image: '/images/products/danfoss/pressure%20switches.png',
      rating: 4.7,
      price: 'Contact for Quote'
    },

    // Beck Products
    {
      id: 5,
      category: 'beck',
      brand: 'Beck',
      name: 'Differential Pressure Switches',
      model: '930 Series',
      description: 'Precision differential pressure monitoring for critical applications.',
      features: [
        'High sensitivity',
        'Adjustable differential',
        'Compact design',
        'Easy calibration'
      ],
      applications: [
        'Filter monitoring',
        'Flow detection',
        'Level measurement',
        'System protection'
      ],
      tags: ['OEM Certified', 'High Sensitivity', 'Compact'],
      image: '/images/products/beck/differential%20pressure%20switch.png',
      rating: 4.8,
      price: 'Contact for Quote'
    },

    // Danfoss Products
    {
      id: 6,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Thermostatic Expansion Valve',
      model: 'TU/TC Series - 068U2075',
      description: 'High-performance thermostatic expansion valve for R22/R407C refrigerants with external equalization and adjustable superheat setting.',
      features: [
        'Temperature range: -40°C to +10°C',
        'Orifice capacity: 16 kW (4.5 TR)',
        'External pressure equalization',
        'Adjustable superheat setting'
      ],
      applications: [
        'Commercial refrigeration',
        'Air conditioning systems',
        'Heat pump applications',
        'Industrial cooling'
      ],
      tags: ['OEM Certified', 'High Capacity', 'Adjustable'],
      image: '/images/products/danfoss/Thermostatic%20expansion%20valve.png',
      rating: 4.9,
      price: 'Contact for Quote'
    },
    {
      id: 7,
      category: 'danfoss',
      brand: 'Danfoss',
      name: 'Hermetic Filter Drier',
      model: 'DCL Series - 023Z503291',
      description: 'Premium hermetic filter drier with 16 cu.in. capacity, copper construction for reliable moisture and contaminant removal.',
      features: [
        '16 cu.in. filter capacity',
        'Copper construction',
        'Hermetic sealing',
        'High filtration efficiency'
      ],
      applications: [
        'Refrigeration systems',
        'Air conditioning units',
        'Heat pump installations',
        'Commercial cooling'
      ],
      tags: ['OEM Certified', 'High Capacity', 'Copper Built'],
      image: '/images/products/danfoss/Hermetic%20filter%20drier.png',
      rating: 4.8,
      price: 'Contact for Quote'
    },

    // Daspass Products
    {
      id: 8,
      category: 'daspass',
      brand: 'Daspass',
      name: 'Industrial Heater Elements',
      model: 'IH Series',
      description: 'High-performance heating elements for industrial applications.',
      features: [
        'High watt density',
        'Uniform heat distribution',
        'Corrosion resistant',
        'Custom configurations'
      ],
      applications: [
        'Process heating',
        'Equipment warming',
        'Freeze protection',
        'Temperature control'
      ],
      tags: ['OEM Certified', 'Energy Efficient', 'Custom Available'],
      image: '/images/products/daspass/heating%20element.png',
      rating: 4.7,
      price: 'Contact for Quote'
    },
    {
      id: 9,
      category: 'daspass',
      brand: 'Daspass',
      name: 'Railway Heater Systems',
      model: 'RH Series',
      description: 'Specialized heating solutions for railway infrastructure.',
      features: [
        'Weather resistant',
        'Low maintenance',
        'Energy efficient',
        'Railway certified'
      ],
      applications: [
        'Point heating',
        'Signal warming',
        'Platform heating',
        'Equipment protection'
      ],
      tags: ['OEM Certified', 'Railway Certified', 'Weather Resistant'],
      image: '/images/products/daspass/railway%20heating%20system.png',
      rating: 4.9,
      price: 'Contact for Quote'
    }    ,
    { id: 10, category: 'danfoss', brand: 'Danfoss', name: 'KP79 Over-Heat Protector', model: 'KP79', description: 'Over-heat protection thermostat for railway RMPU and air-conditioning compressors.', features: ['Compressor over-heat protection','Railway RMPU application','Genuine Danfoss make'], applications: ['RMPU AC coaches','Compressor protection'], tags: ['Danfoss','Railway'], image: '/images/products/danfoss/pressure%20switches.png', rating: 0, price: 'Contact for Quote' },
    { id: 11, category: 'danfoss', brand: 'Danfoss', name: 'HP / LP Pressure Cutout Switches', model: 'KP1 / KP5 / ACB Series', description: 'High and low pressure cutout switches for LHB and RMPU air-conditioning systems.', features: ['HP and LP variants','LHB coach application','Adjustable settings'], applications: ['LHB coaches','RMPU AC'], tags: ['Danfoss','Railway'], image: '/images/products/danfoss/pressure%20switches.png', rating: 0, price: 'Contact for Quote' },
    { id: 12, category: 'danfoss', brand: 'Danfoss', name: 'Eliminator Filter Drier', model: '164S', description: 'Eliminator hermetic filter drier for railway air-conditioning and refrigeration circuits.', features: ['Moisture and acid removal','Hermetic construction','Railway AC application'], applications: ['RMPU AC','Refrigeration'], tags: ['Danfoss','Filter Drier'], image: '/images/products/danfoss/Hermetic%20filter%20drier.png', rating: 0, price: 'Contact for Quote' },
    { id: 13, category: 'roxtec', brand: 'Roxtec', name: 'Cutaway Sealing System', model: 'EPDM Cutaway Sealing', description: 'Modular EPDM cutaway sealing for railway coach cable entries, supply and installation.', features: ['EPDM modules','Supply and installation','Coach cable sealing'], applications: ['LHB coaches','ICF / RCF coaches'], tags: ['Roxtec','Installation'], image: '/images/products/roxtec/cable%20transit%20systems.png', rating: 0, price: 'Contact for Quote' },
    { id: 14, category: 'roxtec', brand: 'Roxtec', name: 'Modular CTS Kit', model: 'CTS / SSK Kit', description: 'Modular cable transit sealing kits for signalling, telecom and electrical installations.', features: ['Modular EPDM sealing','Multi-diameter cables','Fire, water and gas tight'], applications: ['Signalling rooms','Electrical panels','Substations'], tags: ['Roxtec','Cable Transit'], image: '/images/products/roxtec/multi%20diameter%20seals.png', rating: 0, price: 'Contact for Quote' },
    { id: 15, category: 'railway', brand: 'SRE', name: 'DPS Heater Sets', model: 'Differential Pressure Switch Set', description: 'Complete DPS heater sets with switch, wire, Harting pins, SS tube and clamps for railway coaches.', features: ['Complete ready-to-fit set','SS tube and Harting pins included','Supplied to zonal railways'], applications: ['LHB coaches','RMPU AC'], tags: ['Railway','Complete Set'], image: '/images/products/beck/differential%20pressure%20switch.png', rating: 0, price: 'Contact for Quote' },
    { id: 16, category: 'railway', brand: 'Biyar Rubbers', name: 'Anti-Vibration Mounting Pads', model: 'AVM Pads', description: 'Anti-vibration mounting pads for railway equipment and coach installations.', features: ['Vibration isolation','Railway specification supply','Bulk quantities'], applications: ['Coach equipment','DG sets','Compressors'], tags: ['Railway','AVM'], image: '/images/products/daspass/railway%20heating%20system.png', rating: 0, price: 'Contact for Quote' },
    { id: 17, category: 'daspass', brand: 'Daspass', name: 'M-Type Heaters', model: 'M-Type', description: 'M-type heater elements for railway air-conditioning and industrial heating.', features: ['Railway AC application','Uniform heating','Bulk supply'], applications: ['RMPU AC','Industrial heating'], tags: ['Daspass','Railway'], image: '/images/products/daspass/heating%20element.png', rating: 0, price: 'Contact for Quote' },
    { id: 18, category: 'railway', brand: 'SRE', name: 'Copper Sockets & Coils', model: 'Railway Spares', description: 'Copper sockets, coils and allied railway electrical spares against specification and drawing.', features: ['Against drawing / specification','Railway spares','PAN-India supply'], applications: ['Workshops','Production units'], tags: ['Railway Spares'], image: '/images/products/danfoss/aks-3000-pressure-sensors.png', rating: 0, price: 'Contact for Quote' }

  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding-lg bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-content"
          >
            <h1 className="text-display-xl mb-6 sm:mb-8">
              Products & <span className="text-gradient">Services</span>
            </h1>
            <p className="text-body-xl text-gray-300 leading-relaxed mb-8 sm:mb-12 px-4 sm:px-0">
              Discover our comprehensive range of premium industrial solutions from world-class OEM partners.
            </p>
            
            {/* Stats */}
            <div className="grid grid-2-4 grid-responsive max-w-2xl mx-auto">
              {[
                { number: '4', label: 'OEM Partners' },
                { number: '18', label: 'Product Lines' },
                { number: '100%', label: 'Certified' },
                { number: '15+', label: 'Years Experience' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="text-center p-2"
                >
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold text-primary-400 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="section-padding-sm bg-white border-b">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm sm:text-base"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-end">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-300 text-xs sm:text-sm ${
                    selectedCategory === category.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <category.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">{category.name}</span>
                  <span className="xs:hidden">{category.name.split(' ')[0]}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchTerm}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-1-2-3 grid-responsive gap-6 sm:gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  layout
                  className="card overflow-hidden group bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1"
                >
                  {/* Product Image */}
                  <div className="relative h-44 sm:h-52 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                    <img
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      className="w-full h-full object-contain transition-all duration-300 group-hover:scale-110 p-2"
                      onError={(e) => {
                        // Fallback to gradient background if image fails to load
                        console.log(`Image failed to load: ${product.image}`);
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                      onLoad={() => {
                        console.log(`Image loaded successfully: ${product.image}`);
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center" style={{display: 'none'}}>
                      <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{product.brand}</div>
                        <div className="text-sm sm:text-base text-primary-100">{product.name}</div>
                      </div>
                    </div>
                    
                    {/* Tags Overlay */}
                    <div className="absolute top-2 sm:top-4 left-2 sm:left-4 space-y-1 sm:space-y-2">
                      {product.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2 py-1 bg-white/95 text-xs font-medium text-gray-800 rounded-full shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs sm:text-sm font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded-full">{product.brand}</span>
                      <span className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded">{product.model}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-display font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="text-gray-600 text-xs sm:text-sm mb-4 leading-relaxed line-clamp-3">
                      {product.description}
                    </p>

                    {/* Key Features */}
                    <div className="mb-4">
                      <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 flex items-center">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-1" />
                        Key Features:
                      </h4>
                      <div className="space-y-1.5">
                        {product.features.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-1.5 flex-shrink-0"></div>
                            <span className="text-xs text-gray-600 leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Applications */}
                    <div className="mb-5">
                      <h4 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2">Applications:</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {product.applications.slice(0, 3).map((app, index) => (
                          <span
                            key={index}
                            className="px-2.5 py-1 bg-gray-50 text-xs text-gray-600 rounded-md border border-gray-200"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                                         {/* Price and CTA */}
                     <div className="pt-4 border-t border-gray-100">
                       <div className="flex items-center justify-between">
                         <div>
                           <span className="text-xs text-gray-500">Price:</span>
                           <div className="font-semibold text-gray-900 text-sm sm:text-base">{product.price}</div>
                         </div>
                         
                         <Link to="/quote">
                           <motion.button
                             whileHover={{ scale: 1.05 }}
                             whileTap={{ scale: 0.95 }}
                             className="px-3 py-2 bg-primary-500 text-white text-xs font-medium rounded-lg hover:bg-primary-600 transition-all duration-300 flex items-center space-x-1 shadow-sm hover:shadow-md"
                           >
                             <span>Get Quote</span>
                             <ArrowRight className="w-3 h-3" />
                           </motion.button>
                         </Link>
                       </div>
                     </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 sm:py-16"
            >
              <Filter className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-sm sm:text-base text-gray-600">Try adjusting your search or filter criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500 text-white">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-content"
          >
            <Award className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 opacity-80" />
            <h2 className="text-display-md mb-4 sm:mb-6">
              Need Custom Solutions?
            </h2>
            <p className="text-body-lg text-primary-100 mb-6 sm:mb-8 leading-relaxed px-4 sm:px-0">
              Our technical experts can help you find the perfect industrial solution for your specific requirements. 
              Contact us for personalized recommendations and competitive pricing.
            </p>
            <div className="flex flex-col xs:flex-row gap-4 justify-center px-4 sm:px-0">
              <Link to="/quote">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 sm:py-4 sm:px-8 rounded-lg transition-all duration-300 inline-flex items-center justify-center group min-w-[160px]"
                >
                  Request Quote
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Products;
