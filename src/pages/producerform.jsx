import React, { useState } from 'react';
import { Leaf, Handshake, Globe, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const ProducerForm = () => {
  const navigate = useNavigate();
  const { axios } = useAppContext();

  const [form, setForm] = useState({
    applyAs: 'Partner', 
    name: '',
    location: '',
    country: '',
    story: '',
    profileImageUrl: '',
    coverImageUrl: '',
    yearsInBusiness: '',
    specialties: '',
    email: '',
    mobileNumber: ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const data = {
      ...form,
      specialties: form.specialties.split(',').map(s => s.trim())
    };
    try {
      const response = await axios.post('/api/producer/submit', data);
      if (response.data.message) {
        toast.success('Application submitted successfully!');
        navigate('/');
      }
    } catch (err) {
      toast.error('Submission failed. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-brand-cream">
      {/* Top Section */}
      <div className="text-center px-4 max-w-5xl mx-auto pt-32 pb-12">
        <p className="text-xs tracking-[0.35em] text-brand-clay uppercase mb-6">
          Technology for fairer trade
        </p>
        <h1 className="font-serif text-5xl leading-[1.1] text-brand-ink mb-6 sm:text-6xl">
          Join Our Community of <span className="italic">Sustainable Producers</span>
        </h1>
        <p className="text-brand-stone text-lg max-w-2xl mx-auto leading-8 mb-16">
          Connect with conscious consumers worldwide. Share your story, showcase your sustainable products,
          and make a positive impact on our planet through a marketplace built for dignity.
        </p>

        <h2 className="text-xs uppercase tracking-[0.2em] text-brand-clay mb-10">Why Partner With One Planet Market?</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 mb-20">
          {[
            { icon: <Leaf className="text-brand-clay" size={28} />, title: "Eco-Focused", desc: "Reach customers who prioritize sustainability.", color: "border-brand-clay/20" },
            { icon: <Handshake className="text-brand-ink" size={28} />, title: "Fair Trade", desc: "We ensure fair compensation and ethical practices.", color: "border-brand-ink/10" },
            { icon: <Globe className="text-brand-clay" size={28} />, title: "Global reach", desc: "Join a network of like-minded artisans worldwide.", color: "border-brand-clay/20" },
            { icon: <Award className="text-brand-ink" size={28} />, title: "Recognition", desc: "Showcase your commitment to sustainability.", color: "border-brand-ink/10" }
          ].map((item, idx) => (
            <div key={idx} className={`bg-brand-card border ${item.color} rounded-2xl p-6 text-center shadow-sm`}>
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="font-serif text-xl text-brand-ink mb-2">{item.title}</h3>
              <p className="text-sm text-brand-stone leading-6">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Application Form Section */}
      <div className="flex justify-center items-center pb-32 px-4">
        <div className="bg-white border border-brand-ink/5 shadow-xl rounded-[2.5rem] p-8 md:p-14 w-full max-w-3xl">
          <h2 className="text-4xl font-serif text-center text-brand-ink mb-3">Merchant Application</h2>
          <p className="text-brand-stone text-center mb-10 leading-7">
            Tell us about yourself and your sustainable products. All applications are carefully reviewed by our team to ensure alignment with our values.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Apply As Dropdown */}
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Apply As *</label>
              <select
                name="applyAs"
                value={form.applyAs}
                onChange={handleChange}
                required
                className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition text-brand-ink"
              >
                <option value="Partner">Partner</option>
                <option value="Vendor">Vendor</option>
                <option value="Direct Seller">Direct Seller</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Full Name *</label>
                <input
                  name="name"
                  placeholder="e.g. Jane Doe"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Location *</label>
                <input
                  name="location"
                  placeholder="City/State"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Country *</label>
                <input
                  name="country"
                  placeholder="e.g. Italy"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Email Address *</label>
                <input
                  name="email"
                  type="email"
                  placeholder="email@example.com"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Mobile Number *</label>
              <input
                name="mobileNumber"
                placeholder="+1 234 567 890"
                className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Your Story *</label>
              <textarea
                name="story"
                placeholder="Tell us about your craft traditions and manufacturing methods..."
                className="w-full border border-gray-200 rounded-xl p-4 focus:outline-none focus:border-brand-ink transition bg-brand-cream/20"
                onChange={handleChange}
                rows={4}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Profile Image URL *</label>
                <input
                  name="profileImageUrl"
                  placeholder="https://..."
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Cover Image URL *</label>
                <input
                  name="coverImageUrl"
                  placeholder="https://..."
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Years in Business *</label>
                <input
                  name="yearsInBusiness"
                  type="number"
                  placeholder="0"
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-brand-clay font-semibold">Specialties *</label>
                <input
                  name="specialties"
                  placeholder="Textiles, Ceramics, etc."
                  className="w-full border-b border-gray-300 bg-transparent py-3 focus:outline-none focus:border-brand-ink transition"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-brand-ink text-white font-serif text-lg hover:bg-brand-clay transition-all duration-300 shadow-lg"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProducerForm;