import { Car, Users, Plane, Clock, Shield, Phone, MapPin, Briefcase, Calendar, Star, Settings, Wrench } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Users className="w-12 h-12 text-yellow-400" />,
      title: "Chauffeur Service",
      description: "Professional drivers for business meetings, special events, and VIP transportation",
      features: [
        "Professional, uniformed drivers",
        "Luxury vehicles available",
        "Flexible hourly or daily rates",
        "Corporate accounts welcome",
        "Advance booking available"
      ],
    },
    {
      icon: <Plane className="w-12 h-12 text-yellow-400" />,
      title: "Airport Transfers",
      description: "Reliable airport pickup and drop-off services with flight tracking and meet & greet",
      features: [
        "Flight tracking included",
        "Meet & greet service",
        "24/7 availability",
        "Fixed pricing - no surge rates",
        "Comfortable, clean vehicles"
      ],
    },
    {
      icon: <Briefcase className="w-12 h-12 text-yellow-400" />,
      title: "Corporate Fleet Management",
      description: "Comprehensive fleet solutions for businesses of all sizes",
      features: [
        "Customized fleet programs",
        "24/7 vehicle tracking",
        "Maintenance management",
        "Driver training programs",
        "Monthly reporting"
      ],
    },
    {
      icon: <Calendar className="w-12 h-12 text-yellow-400" />,
      title: "Event Transportation",
      description: "Seamless group transportation for weddings, corporate events, and special occasions",
      features: [
        "Multiple vehicle options",
        "Professional chauffeurs",
        "Custom routing",
        "On-time guarantee",
        "24/7 support"
      ],
    },
    {
      icon: <Star className="w-12 h-12 text-yellow-400" />,
      title: "VIP Concierge",
      description: "Premium personal assistance and transportation services for discerning clients",
      features: [
        "Personal driver service",
        "Hotel and restaurant bookings",
        "Shopping assistance",
        "Airport fast-track",
        "24/7 dedicated support"
      ],
    },
    {
      icon: <Car className="w-12 h-12 text-yellow-400" />,
      title: "Luxury Car Rental",
      description: "Premium vehicle rentals for those who appreciate style and performance",
      features: [
        "Latest luxury vehicle models",
        "Short and long-term rental options",
        "24/7 roadside assistance",
        "Comprehensive insurance coverage",
        "Flexible pick-up and drop-off"
      ]
    }
  ];


  const whyChooseUs = [
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "24/7 Availability",
      description: "Round-the-clock service for emergencies and urgent needs"
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Licensed & Insured",
      description: "All our drivers and technicians are fully licensed and insured"
    },
    {
      icon: <Car className="w-8 h-8 text-blue-600" />,
      title: "Fleet Variety",
      description: "Wide range of vehicles from economy to luxury options"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Experienced Team",
      description: "Professional staff with years of automotive industry experience"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive automotive solutions beyond rentals and sales
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Professional Services</h2>
            <p className="text-xl text-gray-600">
              Expert automotive services tailored to your specific needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-center">{service.description}</p>
                
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <a 
                    href="tel:+1234567890"
                    className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors inline-block"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chauffeur Service Details */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Premium Chauffeur Experience</h2>
              <div className="space-y-6">
                <p className="text-lg text-gray-600">
                  Our professional chauffeur service provides you with experienced, courteous drivers and luxury 
                  vehicles for any occasion. Whether it's a business meeting, special event, or airport transfer, 
                  we ensure you arrive in style and comfort.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow">
                    <h4 className="font-semibold text-gray-900 mb-2">Business Travel</h4>
                    <p className="text-sm text-gray-600">Professional service for corporate clients</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <h4 className="font-semibold text-gray-900 mb-2">Special Events</h4>
                    <p className="text-sm text-gray-600">Weddings, parties, and celebrations</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <h4 className="font-semibold text-gray-900 mb-2">City Tours</h4>
                    <p className="text-sm text-gray-600">Guided tours with local knowledge</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow">
                    <h4 className="font-semibold text-gray-900 mb-2">VIP Service</h4>
                    <p className="text-sm text-gray-600">Luxury vehicles and premium treatment</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Chauffeur service"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Professional Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Professional Automotive Services</h2>
            <p className="text-xl text-gray-600">
              Expert solutions for all your automotive needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Settings className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-center mb-4">Vehicle Diagnostics</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Advanced computer diagnostics</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Engine performance analysis</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Electrical system testing</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wrench className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-center mb-4">Preventive Maintenance</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Scheduled maintenance programs</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Fluid checks and changes</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Brake system inspection</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-center mb-4">Vehicle Protection</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Paint protection films</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Interior protection</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                  <span>Rust proofing</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <a 
              href="tel:+254720525060"
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors inline-flex items-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Contact Us for Details
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-600">
              Experience the difference with our professional automotive services
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">{reason.icon}</div>
                <h3 className="text-lg font-semibold mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Service Areas</h2>
            <p className="text-xl text-gray-600">
              We provide services throughout the metropolitan area
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <MapPin className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Downtown Core</h3>
              <p className="text-gray-600">Business district and city center locations</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <MapPin className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Airport Area</h3>
              <p className="text-gray-600">All major airports and surrounding hotels</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <MapPin className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Suburbs</h3>
              <p className="text-gray-600">Residential areas within 50 miles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Book a Service?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact us today to schedule your service or get a customized quote
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:+1234567890"
              className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
            <a 
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;