import React from 'react';

const pricingTiers = [
  {
    name: 'Standard Saver',
    price: '₹299',
    frequency: 'Per Meal',
    description: 'Perfect for quick, one-time delicious meals.',
    features: [
      'Access to all restaurants',
      'Standard delivery speed',
      'Basic customer support',
      'No minimum order value',
    ],
    isFeatured: false,
    buttonText: 'Select Standard',
    buttonClass: 'bg-orange-100 text-orange-600 hover:bg-orange-200',
  },
  {
    name: 'Premium Member',
    price: '₹1499',
    frequency: 'Per Month',
    description: 'The ultimate plan for regular users and maximum savings.',
    features: [
      'Free Unlimited Delivery',
      'Exclusive 10% Off on all orders',
      'Priority customer support 24/7',
      'Early access to new restaurants',
    ],
    isFeatured: true, 
    buttonText: 'Go Premium Today',
    buttonClass: 'bg-orange-500 text-white shadow-lg hover:bg-orange-600',
  },
  {
    name: 'Quick Lite',
    price: '₹99',
    frequency: 'Monthly Fee',
    description: 'Low monthly fee for priority treatment on every order.',
    features: [
      'Reduced service fee (50% off)',
      'Priority ordering queue',
      'Express delivery option',
      'Special member-only discounts',
    ],
    isFeatured: false,
    buttonText: 'Start Trial',
    buttonClass: 'bg-orange-100 text-orange-600 hover:bg-orange-200',
  },
];

export default function Pricing() {
  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-gray-50">
      <div className="mx-auto max-w-7xl">
        
      
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Smart Savings
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Choose Your Perfect Plan
          </p>
        </div>


        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`
                p-10 rounded-2xl shadow-xl transition duration-300
                ${tier.isFeatured
                  ? 'bg-white border-4 border-orange-500 transform scale-105 shadow-2xl'
                  : 'bg-white border border-gray-100 hover:shadow-lg'
                }
                flex flex-col
              `}
            >
              <h3 className="text-3xl font-extrabold text-gray-900">
                {tier.name}
              </h3>
              <p className="mt-4 text-gray-600">{tier.description}</p>
              
              <div className="mt-6">
                <span className="text-5xl font-extrabold tracking-tight text-gray-900">
                  {tier.price}
                </span>
                <span className="text-lg font-medium text-gray-500 ml-1">
                  /{tier.frequency}
                </span>
              </div>
              
              <ul className="mt-8 space-y-3 text-left flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start text-gray-700">
                
                    <svg className="h-6 w-6 flex-shrink-0 text-orange-500 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a
                href="#"
                className={`mt-10 block w-full text-center rounded-lg py-3 font-semibold transition duration-300 ${tier.buttonClass}`}
              >
                {tier.buttonText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}