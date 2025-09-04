import { Users, Settings, Fuel, CheckCircle, Phone } from 'lucide-react';

const CarRentals = () => {
  const rentalCars = [
    {
      id: 'suv-1',
      name: 'TX Prado',
      category: 'Luxury SUV',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600',
      features: ['7 Seats', 'Automatic', '4WD', 'Leather Seats', 'Sunroof'],
      specs: {
        passengers: 7,
        transmission: 'Automatic',
        fuel: 'Diesel',
        luggage: 5
      },
      rates: {
        daily: 15000,
        weekly: 90000,
        monthly: 320000
      }
    },
    {
      id: 'suv-2',
      name: 'Toyota Harrier',
      category: 'Premium SUV',
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c6988f?w=600',
      features: ['5 Seats', 'Automatic', 'AWD', 'Panoramic Sunroof', 'Premium Sound'],
      specs: {
        passengers: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        luggage: 4
      },
      rates: {
        daily: 12000,
        weekly: 75000,
        monthly: 280000
      }
    },
    {
      id: 'sedan-1',
      name: 'Toyota Axio',
      category: 'Economy Sedan',
      image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600',
      features: ['5 Seats', 'Automatic', 'Fuel Efficient', 'A/C', 'Bluetooth'],
      specs: {
        passengers: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        luggage: 2
      },
      rates: {
        daily: 6000,
        weekly: 35000,
        monthly: 120000
      }
    },
    {
      id: 'sedan-2',
      name: 'Toyota Premio',
      category: 'Executive Sedan',
      image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=600',
      features: ['5 Seats', 'Automatic', 'Leather Seats', 'A/C', 'Touchscreen'],
      specs: {
        passengers: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        luggage: 3
      },
      rates: {
        daily: 8000,
        weekly: 45000,
        monthly: 160000
      }
    },
    {
      id: 'suv-3',
      name: 'Mazda CX-5',
      category: 'Compact SUV',
      image: 'https://images.unsplash.com/photo-1609525312415-9c0a6d0a9af7?w=600',
      features: ['5 Seats', 'Automatic', 'AWD', 'Bose Sound', 'Heated Seats'],
      specs: {
        passengers: 5,
        transmission: 'Automatic',
        fuel: 'Petrol',
        luggage: 4
      },
      rates: {
        daily: 10000,
        weekly: 60000,
        monthly: 220000
      }
    },
    {
      id: 'suv-4',
      name: 'Nissan X-Trail',
      category: 'Midsize SUV',
      image: 'https://images.unsplash.com/photo-1633114128174-2d48e4beb523?w=600',
      features: ['7 Seats', 'Automatic', 'AWD', '360 Camera', 'Dual Zone A/C'],
      specs: {
        passengers: 7,
        transmission: 'Automatic',
        fuel: 'Petrol',
        luggage: 5
      },
      rates: {
        daily: 11000,
        weekly: 65000,
        monthly: 240000
      }
    },
    {
      id: 'luxury-1',
      name: 'Land Cruiser V8',
      category: 'Premium SUV',
      image: 'https://images.unsplash.com/photo-1580273916551-e264c7d2e4d7?w=600',
      features: ['8 Seats', 'Automatic', '4WD', 'Leather', 'Premium Sound', 'Sunroof'],
      specs: {
        passengers: 8,
        transmission: 'Automatic',
        fuel: 'Diesel',
        luggage: 6
      },
      rates: {
        daily: 20000,
        weekly: 120000,
        monthly: 450000
      }
    }
  ];


  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Premium Car Rentals</h1>
          <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto">
            Experience luxury and comfort with our premium fleet of vehicles
          </p>
        </div>
      </section>

      {/* Vehicle Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Rental Fleet</h2>
            <p className="text-xl text-gray-600">
              Well-maintained vehicles for every need and budget
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentalCars.map((car) => (
              <div key={car.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{car.name}</h3>
                      <p className="text-gray-600">{car.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-800">KES {car.rates.daily.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">per day</p>
                    </div>
                  </div>

                  {/* Vehicle Specs */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm text-gray-700">{car.specs.passengers} Seats</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Settings className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm text-gray-700">{car.specs.transmission}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Fuel className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm text-gray-700">{car.specs.fuel}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm text-gray-700">{car.specs.luggage} Bags</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {car.features.map((feature, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">${car.rates.daily}</p>
                        <p className="text-xs text-gray-600">Daily</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">${car.rates.weekly}</p>
                        <p className="text-xs text-gray-600">Weekly</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">${car.rates.monthly}</p>
                        <p className="text-xs text-gray-600">Monthly</p>
                      </div>
                    </div>
                  </div>

                  <a
                    href="tel:+254720525060"
                    className="flex items-center justify-center w-full bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call to Book
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Ready to Book Your Ride?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact us today to reserve your preferred vehicle or inquire about our rental options
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+254720525060"
              className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-black bg-yellow-500 hover:bg-yellow-600 md:py-4 md:text-lg md:px-8 transition-colors"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now: +254 720 525060
            </a>
            <a
              href="https://wa.me/254720525060"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 md:py-4 md:text-lg md:px-8 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.5 14.4l-2.4-1.8c-.2-.2-.5-.2-.7 0l-1.1.9c-.2.2-.5.1-.7-.1-.6-.6-1.5-1.7-1.7-2.1-.1-.2 0-.5.2-.6l1-.8c.1-.1.2-.3.1-.5l-.9-2.3c-.1-.2-.3-.4-.5-.4h-1.1c-.2 0-.4.1-.5.2-1.5 1.5-1.4 3.7.3 6.1 1.4 2 3.3 3.3 4.4 3.9 1.1.6 2.1.7 2.8.7h.1c.8 0 1.2-.2 1.5-.5.2-.2.3-.5.2-.8v-1.2c0-.2-.2-.4-.4-.5zm-5.5 4.8c-.4 0-.9-.1-1.6-.4-1-.5-2.7-1.6-4-3.5-1.4-2-1.6-3.7-1.2-4.8v-.1l.6-.1h1.2l.9 2.3-.7.9c-.2.3-.3.8-.1 1.2.3.6 1.3 1.9 2.2 2.5.2.2.6.3.9.1l1.1-.7 2.3.9v1.2l-.1.6c-.2.1-.5.2-.7.2z"/>
                <path d="M20.5 3.5c-1.9-1.9-4.4-3-7.1-3-5.5 0-10 4.5-10 10 0 1.8.5 3.5 1.4 5l-1.5 4.4 4.6-1.5c1.4.8 3 1.2 4.6 1.2 5.5 0 10-4.5 10-10 0-2.7-1.1-5.2-3-7.1zm-1.4 12.8c0 4.1-3.3 7.4-7.4 7.4-1.4 0-2.7-.4-3.9-1.1l-.3-.2-3.1 1 1-3.1-.2-.3c-.8-1.2-1.2-2.5-1.2-3.9 0-4.1 3.3-7.4 7.4-7.4 2 0 3.8.8 5.2 2.1 1.4 1.3 2.1 3.1 2.1 5.1v.4z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Rental Terms */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Rental Terms & Conditions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-semibold">Age Requirement</h3>
              </div>
              <p className="text-gray-600">Minimum age of 21 years with valid driver's license</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-semibold">Insurance Included</h3>
              </div>
              <p className="text-gray-600">Comprehensive insurance coverage included in all rentals</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-semibold">Fuel Policy</h3>
              </div>
              <p className="text-gray-600">Return with same fuel level as pickup</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-semibold">24/7 Support</h3>
              </div>
              <p className="text-gray-600">Round-the-clock roadside assistance available</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-semibold">Free Cancellation</h3>
              </div>
              <p className="text-gray-600">Cancel up to 24 hours before pickup at no charge</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-semibold">Unlimited Mileage</h3>
              </div>
              <p className="text-gray-600">Drive as much as you need within rental period</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CarRentals;