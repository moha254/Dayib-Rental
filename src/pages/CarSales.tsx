import { Calendar, Gauge, Fuel, Settings, Phone, Mail } from 'lucide-react';

const CarSales = () => {

  const carsForSale = [
    {
      id: 'sale-1',
      name: '2021 Toyota Camry',
      price: 3500000,
      year: 2021,
      mileage: '32,000',
      condition: 'Excellent',
      image: 'https://images.pexels.com/photos/1236678/pexels-photo-1236678.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Hybrid Engine', 'Leather Seats', 'Backup Camera', 'Bluetooth', 'Cruise Control'],
      specs: {
        engine: '2.5L Hybrid',
        transmission: 'CVT Automatic',
        fuelType: 'Hybrid',
        drivetrain: 'FWD',
        mpg: '52 City / 56 Hwy',
        color: 'Silver'
      },
      description: 'Well-maintained Toyota Camry Hybrid with excellent fuel economy and reliability. Single owner, complete service history available.'
    },
    {
      id: 'sale-2',
      name: '2020 Honda CR-V',
      price: 4200000,
      year: 2020,
      mileage: '24,500',
      condition: 'Excellent',
      image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['AWD', 'Sunroof', 'Heated Seats', 'Apple CarPlay', 'Safety Sense 2.0'],
      specs: {
        engine: '1.5L Turbo',
        transmission: 'CVT Automatic',
        fuelType: 'Gasoline',
        drivetrain: 'AWD',
        mpg: '28 City / 34 Hwy',
        color: 'White Pearl'
      },
      description: 'Spacious and reliable Honda CR-V with all-wheel drive. Perfect for families and adventure seekers. Excellent condition inside and out.'
    },
    {
      id: 'sale-3',
      name: '2019 BMW X3',
      price: 5200000,
      year: 2019,
      mileage: '42,000',
      condition: 'Very Good',
      image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Premium Package', 'Navigation', 'Panoramic Roof', 'Heated/Cooled Seats', 'Premium Audio'],
      specs: {
        engine: '2.0L Twin Turbo',
        transmission: '8-Speed Automatic',
        fuelType: 'Gasoline',
        drivetrain: 'AWD',
        mpg: '23 City / 29 Hwy',
        color: 'Jet Black'
      },
      description: 'Luxury BMW X3 with premium features and performance. Well-maintained with service records. Perfect blend of comfort and sportiness.'
    },
    {
      id: 'sale-4',
      name: '2022 Ford F-150',
      price: 6100000,
      year: 2022,
      mileage: '18,000',
      condition: 'Excellent',
      image: 'https://images.pexels.com/photos/1335080/pexels-photo-1335080.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['4WD', 'Towing Package', 'Bed Liner', 'Backup Camera', 'SYNC 4'],
      specs: {
        engine: '3.5L EcoBoost V6',
        transmission: '10-Speed Automatic',
        fuelType: 'Gasoline',
        drivetrain: '4WD',
        mpg: '20 City / 26 Hwy',
        color: 'Oxford White'
      },
      description: 'Powerful and capable Ford F-150 with EcoBoost engine. Perfect for work and play. Low mileage and excellent condition.'
    },
    {
      id: 'sale-5',
      name: '2020 Mercedes C-Class',
      price: 4800000,
      year: 2020,
      mileage: '35,800',
      condition: 'Very Good',
      image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['Premium Interior', 'MBUX Infotainment', 'LED Headlights', 'Wireless Charging', 'AMG Styling'],
      specs: {
        engine: '2.0L Turbo',
        transmission: '9G-TRONIC Automatic',
        fuelType: 'Gasoline',
        drivetrain: 'RWD',
        mpg: '24 City / 35 Hwy',
        color: 'Polar White'
      },
      description: 'Elegant Mercedes-Benz C-Class with luxury appointments and advanced technology. Well-cared for with complete maintenance records.'
    },
    {
      id: 'sale-6',
      name: '2021 Jeep Wrangler',
      price: 5600000,
      year: 2021,
      mileage: '28,500',
      condition: 'Excellent',
      image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: ['4WD', 'Removable Doors', 'Rock Rails', 'Skid Plates', 'Trail Rated'],
      specs: {
        engine: '3.6L V6',
        transmission: '8-Speed Automatic',
        fuelType: 'Gasoline',
        drivetrain: '4WD',
        mpg: '22 City / 24 Hwy',
        color: 'Granite Crystal'
      },
      description: 'Adventure-ready Jeep Wrangler Unlimited with off-road capabilities. Perfect for outdoor enthusiasts. Excellent condition with no accidents.'
    }
  ];

  const handleAppointmentRequest = (car: typeof carsForSale[0]) => {
    const message = `Hi, I'm interested in making an appointment to view the ${car.name} priced at KES ${car.price.toLocaleString()}. Please contact me to schedule a visit.`;
    const whatsappUrl = `https://wa.me/254720525060?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Cars for Sale</h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto">
            Quality pre-owned vehicles with transparent pricing and comprehensive warranties
          </p>
        </div>
      </section>

      {/* Inventory Showcase */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Available Inventory</h2>
            <p className="text-xl text-gray-600">
              Carefully selected vehicles with detailed inspections and service records
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {carsForSale.map((car) => (
              <div key={car.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {car.condition}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{car.name}</h3>
                      <p className="text-gray-600">{car.year} • {car.mileage} miles</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">KES {car.price.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Key Specs */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <Settings className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{car.specs.transmission}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Fuel className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{car.specs.fuelType}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Gauge className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{car.specs.mpg}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{car.year}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {car.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {feature}
                        </span>
                      ))}
                      {car.features.length > 3 && (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                          +{car.features.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {car.description}
                  </p>

                  <button
                    onClick={() => handleAppointmentRequest(car)}
                    className="w-full bg-yellow-400 text-gray-900 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                  >
                    Make an Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Financing Options</h2>
            <p className="text-xl text-gray-600">
              We offer flexible financing solutions to help you get behind the wheel
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-bold mb-4">Competitive Rates</h3>
              <p className="text-gray-600">
                Starting from 3.9% APR for qualified buyers with flexible terms from 36 to 72 months
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Pre-Approval</h3>
              <p className="text-gray-600">
                Get pre-approved in minutes with our quick online application process
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Trade-In Value</h3>
              <p className="text-gray-600">
                We offer fair trade-in values for your current vehicle to reduce your new purchase price
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Warranty & Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Promise to You</h2>
            <p className="text-xl text-gray-600">
              Every vehicle comes with our commitment to quality and customer satisfaction
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-blue-800" />
              </div>
              <h3 className="text-lg font-semibold mb-2">30-Day Warranty</h3>
              <p className="text-gray-600 text-sm">
                Comprehensive warranty on all major components
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gauge className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Multi-Point Inspection</h3>
              <p className="text-gray-600 text-sm">
                125-point inspection on every vehicle
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Service Records</h3>
              <p className="text-gray-600 text-sm">
                Complete maintenance history available
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">After-Sale Support</h3>
              <p className="text-gray-600 text-sm">
                Ongoing support and service recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our team is here to help you find the right vehicle at the right price
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:+254720525060"
              className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-colors"
            >
              Call Our Sales Team
            </a>
            <a 
              href="https://wa.me/254720525060"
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

export default CarSales;