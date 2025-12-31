
import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../constants';

const Contact: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <span className="text-amber-600 font-semibold tracking-widest uppercase">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif text-neutral-900">Visit Us in Dubai</h2>
            
            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="bg-neutral-100 p-3 rounded-full text-amber-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900">Address</h4>
                  <p className="text-neutral-500 font-light">{RESTAURANT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-neutral-100 p-3 rounded-full text-amber-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900">Phone</h4>
                  <p className="text-neutral-500 font-light">{RESTAURANT_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-neutral-100 p-3 rounded-full text-amber-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900">Hours</h4>
                  <p className="text-neutral-500 font-light">Weekdays: {RESTAURANT_INFO.hours.weekdays}</p>
                  <p className="text-neutral-500 font-light">Weekends: {RESTAURANT_INFO.hours.weekends}</p>
                </div>
              </div>
            </div>

            {/* Google Maps Mock */}
            <div className="w-full h-64 bg-neutral-100 rounded-lg relative overflow-hidden shadow-inner mt-8">
               <img 
                 src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
                 className="w-full h-full object-cover opacity-50 filter grayscale" 
                 alt="Bella Vista Dubai Location Map" 
                 loading="lazy"
                 decoding="async"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-white p-4 shadow-xl rounded-lg">
                    <span className="text-amber-600 font-bold block text-sm">BELLA VISTA DUBAI</span>
                    <span className="text-xs text-neutral-400">View on Google Maps</span>
                 </div>
               </div>
            </div>
          </div>

          <div className="bg-neutral-50 p-10 rounded-2xl shadow-lg border border-neutral-100 h-fit">
            <h3 className="text-2xl font-serif font-bold text-neutral-900 mb-8">Send a Message</h3>
            
            {isSuccess ? (
              <div className="bg-green-50 text-green-700 p-6 rounded-lg text-center font-medium animate-pulse">
                Thank you! Your message has been sent. We'll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2 font-bold">Full Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-white border border-neutral-200 rounded p-4 text-neutral-900 focus:ring-2 focus:ring-amber-500 transition-all outline-none"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2 font-bold">Email Address</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-white border border-neutral-200 rounded p-4 text-neutral-900 focus:ring-2 focus:ring-amber-500 transition-all outline-none"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2 font-bold">Message</label>
                  <textarea 
                    required
                    className="w-full bg-white border border-neutral-200 rounded p-4 text-neutral-900 focus:ring-2 focus:ring-amber-500 transition-all outline-none h-40"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-neutral-900 text-white font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all text-sm shadow-xl"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
