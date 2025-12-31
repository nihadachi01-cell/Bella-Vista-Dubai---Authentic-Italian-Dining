
import React, { useState } from 'react';
import { ReservationData } from '../types';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: 2,
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    console.log('Reservation Submitted:', formData);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '19:00',
        guests: 2,
        specialRequests: ''
      });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section id="reservations" className="py-24 bg-neutral-900 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Info Side */}
          <div className="md:w-1/3 p-10 bg-amber-600 flex flex-col justify-center items-start">
            <h2 className="text-3xl font-serif font-bold mb-6">Reservation</h2>
            <p className="text-amber-100 mb-8 font-light italic">
              "Indulge in an evening where every detail is tailored to perfection. Your table awaits."
            </p>
            <ul className="space-y-4 text-sm font-medium tracking-wide">
              <li className="flex items-center">
                <span className="mr-3">📍</span> DIFC, Gate Village 5, Dubai
              </li>
              <li className="flex items-center">
                <span className="mr-3">📞</span> +971 4 555 1234
              </li>
              <li className="flex items-center">
                <span className="mr-3">📧</span> booking@bellavista.ae
              </li>
            </ul>
          </div>

          {/* Form Side */}
          <div className="md:w-2/3 p-10 bg-neutral-800">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20 animate-fade-in">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif font-bold">Table Reserved!</h3>
                <p className="text-neutral-400 font-light">We've received your request and will confirm via email shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="px-8 py-3 bg-amber-600 text-white font-bold uppercase tracking-widest hover:bg-amber-700 transition-all text-sm mt-4"
                >
                  Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-bold">Your Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-amber-500 transition-all"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-bold">Email Address</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-amber-500 transition-all"
                      placeholder="e.g. john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-bold">Date</label>
                    <input 
                      required
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-amber-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-bold">Time</label>
                    <select 
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-amber-500 transition-all"
                    >
                      <option value="12:00">12:00 PM</option>
                      <option value="13:30">01:30 PM</option>
                      <option value="19:00">07:00 PM</option>
                      <option value="20:30">08:30 PM</option>
                      <option value="22:00">10:00 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-bold">Guests</label>
                    <input 
                      required
                      type="number" 
                      name="guests"
                      min="1"
                      max="20"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-amber-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2 font-bold">Special Requests</label>
                  <textarea 
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-700 border-none rounded p-3 text-white focus:ring-2 focus:ring-amber-500 transition-all h-24"
                    placeholder="e.g. Birthday celebration, window table, dietary requirements..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full py-4 bg-amber-600 text-white font-bold uppercase tracking-widest hover:bg-amber-700 transition-all text-sm shadow-xl flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Securing your table...
                    </>
                  ) : 'Confirm Booking'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservations;
