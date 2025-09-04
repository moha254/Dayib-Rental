import { Users, Target, Award, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="w-8 h-8 text-yellow-400" />,
      title: "Excellence",
      description: "We strive for excellence in every vehicle we offer and every service we provide"
    },
    {
      icon: <Heart className="w-8 h-8 text-yellow-400" />,
      title: "Customer First",
      description: "Your satisfaction is our top priority, and we go above and beyond to exceed expectations"
    },
    {
      icon: <Target className="w-8 h-8 text-yellow-400" />,
      title: "Reliability",
      description: "Count on us for dependable vehicles and consistent, professional service"
    },
    {
      icon: <Users className="w-8 h-8 text-yellow-400" />,
      title: "Trust",
      description: "Building lasting relationships through transparency, honesty, and integrity"
    }
  ];

  const reasons = [
    "Over 10 years of experience in the automotive industry",
    "Rigorous vehicle inspection and maintenance standards",
    "Comprehensive insurance coverage on all rentals",
    "Transparent pricing with no hidden fees",
    "24/7 customer support and roadside assistance",
    "Professional and courteous staff",
    "Wide selection of vehicles for every need and budget",
    "Flexible rental terms and competitive rates"
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Dayib Auto</h1>
          <p className="text-xl lg:text-2xl text-blue-100 max-w-3xl mx-auto">
            Your trusted automotive partner, committed to providing exceptional vehicles and outstanding service since 2013
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Founded in 2013, Dayib Rental and Auto Sales began as a small family business with a simple mission: 
                  to provide reliable, affordable transportation solutions to our community. What started with just a 
                  handful of vehicles has grown into one of the region's most trusted automotive service providers.
                </p>
                <p>
                  Our founder, Dayib Ahmed, recognized the need for a car rental and sales company that truly puts 
                  customers first. With a background in automotive service and a passion for helping people, he built 
                  Dayib Auto on the principles of honesty, reliability, and exceptional customer service.
                </p>
                <p>
                  Today, we're proud to serve thousands of satisfied customers with our comprehensive range of services, 
                  from daily car rentals to vehicle sales and professional automotive services. Our commitment to quality 
                  and customer satisfaction remains as strong as ever.
                </p>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg">
                To provide exceptional automotive solutions that exceed our customers' expectations through quality 
                vehicles, transparent pricing, and outstanding service. We are committed to making car rental and 
                purchasing accessible, reliable, and stress-free for everyone.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg">
                To become the leading automotive service provider in our region, known for innovation, integrity, 
                and customer satisfaction. We envision a future where every customer experience with Dayib Auto 
                exceeds expectations and builds lasting relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Dayib Auto?</h2>
            <p className="text-xl text-gray-600">
              Here's what sets us apart from the competition
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0"></div>
                <p className="text-gray-700">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;