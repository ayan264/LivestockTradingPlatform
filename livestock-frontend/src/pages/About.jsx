import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaHandshake, FaAward, FaLeaf } from 'react-icons/fa';

const About = () => {
  const team = [
    { name: 'John Mwangi', role: 'Founder & CEO', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { name: 'Mary Wanjiru', role: 'Head of Operations', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
    { name: 'Peter Ochieng', role: 'Livestock Expert', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
    { name: 'Grace Akinyi', role: 'Customer Support', image: 'https://randomuser.me/api/portraits/women/4.jpg' },
  ];

  const values = [
    { icon: FaHandshake, title: 'Trust', desc: 'We build trust through transparency and verified transactions' },
    { icon: FaLeaf, title: 'Sustainability', desc: 'Promoting sustainable livestock farming practices' },
    { icon: FaAward, title: 'Quality', desc: 'Ensuring only quality livestock is traded on our platform' },
    { icon: FaUsers, title: 'Community', desc: 'Building a strong community of farmers and buyers' },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-emerald-600 to-green-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About LiveTrade</h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Transforming livestock trading in Kenya through technology and trust
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To create a transparent, efficient, and accessible livestock trading platform 
              that connects farmers directly with buyers, eliminating middlemen and ensuring 
              fair prices for all.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
                <item.icon className="text-4xl text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Meet Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-emerald-200"
                />
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-emerald-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl text-emerald-100 mb-8">
            Be part of the livestock trading revolution
          </p>
          <Link to="/register" className="bg-white text-emerald-700 px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition">
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
