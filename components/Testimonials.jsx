import React from 'react';

export default function Testimonials() {
  const testimonialsData = [
    {
      quote: "Amazing taste and super-fast delivery. I got my meal hot and fresh in under 25 minutes. My new go-to food app!",
      name: "Rohan Patil",
      title: "Satisfied Customer",
      rating: 5,
    },
    {
      quote: "The quality of food delivered is consistently excellent. Plus, their customer service is top-notch when I need help.",
      name: "Priya Sharma",
      title: "Food Enthusiast",
      rating: 5,
    },
    {
      quote: "Great value for money and the deals are fantastic. I highly recommend this service to anyone who loves quick delivery.",
      name: "Amit Varma",
      title: "Budget-Friendly User",
      rating: 4,
    },
  ];

  const StarRating = ({ count }) => (
    <div className="flex justify-center text-amber-400 mb-3">
      {Array(count)
        .fill(0)
        .map((_, i) => (
          <svg key={i} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.817 2.046a1 1 0 00-.363 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.817-2.046a1 1 0 00-1.175 0l-2.817 2.046c-.785.57-1.84-.197-1.54-1.118l1.07-3.292a1 1 0 00-.363-1.118L2.203 8.72a1 1 0 01.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
          </svg>
        ))}
    </div>
  );

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-gray-50">
      <div className="mx-auto max-w-7xl">
        
       
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Trust & Reliability
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            What Our Customers Say
          </p>
        </div>

       
        <div className="grid md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div 
              key={index} 
              className="p-8 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center transition duration-300 hover:shadow-2xl"
            >
             
              <StarRating count={testimonial.rating} />
              
             
              <p className="text-lg italic text-gray-700 leading-relaxed mb-6">
                “{testimonial.quote}”
              </p>
              
             
              <div className="w-12 h-1 bg-orange-400 rounded-full mb-4"></div>

             
              <h4 className="font-extrabold text-xl text-gray-900">
                {testimonial.name}
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                {testimonial.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}