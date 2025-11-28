
import React from 'react';

const FeatureIcon = ({ children }) => (
  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 mb-4 mx-auto">
    {children}
  </div>
);

export default function Features() {
  const featuresList = [
    {
      name: 'Lightning Delivery',
      description: 'Your hot and fresh food arrives in under 30 minutes, guaranteed. Track your order in real-time.',
      icon: (
       
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'Quality Guaranteed',
      description: 'We partner only with top-rated restaurants, ensuring every ingredient is fresh and of the highest quality.',
      icon: (
        
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.227a1 1 0 011.902 0l1.588 4.793 4.966.36c.866.064 1.214 1.054.582 1.688l-3.882 3.79.92 5.39c.152.889-.773 1.554-1.55 1.118l-4.444-2.336-4.444 2.336c-.777.436-1.702-.229-1.55-1.118l.92-5.39-3.882-3.79c-.632-.634-.284-1.624.582-1.688l4.966-.36L11.049 2.227z" />
        </svg>
      ),
    },
    {
      name: 'Best Value Deals',
      description: 'Enjoy delicious meals without overspending. Exclusive deals and discounts are always available for our users.',
      icon: (
       
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414l4.243-4.243a1 1 0 111.414 1.414l-4.243 4.243 4.243 4.243a1 1 0 01-1.414 1.414zM12 21a9 9 0 01-9-9 9 9 0 019-9 9 9 0 019 9 9 9 0 01-9 9z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-gray-50">
      <div className="mx-auto max-w-xl text-center mb-16">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          Our Promise
        </h2>
        <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Why We Are Your Best Choice
        </p>
      </div>

      <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8 lg:gap-12">
        {featuresList.map((feature) => (
          <div 
            key={feature.name} 
            className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 text-center transition duration-300 hover:shadow-2xl hover:border-orange-200"
          >
        
            <FeatureIcon>{feature.icon}</FeatureIcon>
            
          
            <h3 className="font-bold text-2xl text-gray-900 mt-4 mb-3">
              {feature.name}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}


