'use client';

import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: "Do you provide 24/7 emergency plumbing services?",
    answer: "Yes! We offer 24/7 emergency plumbing services throughout Federal Way and South King County. We typically arrive within 60 minutes for true emergencies, and we don't charge extra fees for nights, weekends, or holidays - our emergency rates are the same around the clock."
  },
  {
    question: "What areas do you serve in South King County?",
    answer: "We primarily serve Federal Way and surrounding areas including Des Moines, Auburn, Kent, Renton, SeaTac, Burien, and Tukwila. We have extensive local knowledge of each area's unique plumbing challenges, from Federal Way's hard water issues to Des Moines' salt air corrosion and Auburn's clay soil problems."
  },
  {
    question: "Are you licensed and insured?",
    answer: "Absolutely! We're fully licensed by Washington State (License #PLUMBWA123456) and carry comprehensive insurance including $1 million in general liability coverage. All our technicians are licensed professionals, not handymen or unlicensed contractors."
  },
  {
    question: "Do you provide written estimates before starting work?",
    answer: "Yes, we always provide upfront written estimates before beginning any work. We believe in transparent pricing with no hidden fees or surprise charges. You'll know exactly what the job will cost before we start, and we honor our quotes."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, checks, and all major credit cards (Visa, MasterCard, American Express, Discover). We also offer financing options with 0% interest for qualified customers, including 12-18 month terms depending on the project size."
  },
  {
    question: "Do you offer warranties on your plumbing work?",
    answer: "Yes! We provide comprehensive warranties on all our work. Most repairs come with a 2-year parts and labor warranty, while major installations like water heaters include up to 10 years of warranty coverage. We also offer extended warranty options for additional peace of mind."
  },
  {
    question: "How quickly can you respond to service calls?",
    answer: "For regular service calls, we typically offer same-day or next-day appointments. For emergencies, we guarantee arrival within 60 minutes in Federal Way and surrounding areas. Our average emergency response time is actually around 35 minutes."
  },
  {
    question: "What makes you different from other plumbing companies?",
    answer: "Our local expertise sets us apart. We've been serving Federal Way specifically for over 15 years and understand the unique challenges - from hard water issues to aging infrastructure in certain neighborhoods. Plus, we offer transparent pricing, professional licensing, comprehensive insurance, and 800+ five-star reviews from satisfied local customers."
  },
  {
    question: "Do you handle both residential and commercial plumbing?",
    answer: "Yes, we provide both residential and light commercial plumbing services. This includes homes, condos, apartments, small businesses, restaurants, and retail spaces throughout Federal Way and South King County."
  },
  {
    question: "Can you help with plumbing emergencies during bad weather?",
    answer: "Absolutely! We understand that plumbing emergencies don't stop for Pacific Northwest weather. We respond to calls during storms, snow, ice, and other challenging weather conditions. Our technicians are equipped with appropriate vehicles and safety gear to reach you safely."
  },
  {
    question: "Do you offer senior or military discounts?",
    answer: "Yes! We offer a 10% discount for seniors (65+) and active/veteran military personnel. We're proud to support our community's seniors and those who have served our country. Just mention the discount when you call to schedule service."
  },
  {
    question: "What should I do if I have a plumbing emergency right now?",
    answer: "For immediate emergencies: 1) Call us right away at (253) 555-0123, 2) Turn off the main water supply if there's flooding, 3) Move valuables away from water, 4) Don't use electrical appliances near standing water, and 5) For gas leaks, evacuate immediately and call 911 first, then call us."
  }
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our plumbing services, pricing, and service areas. 
            Don't see your question? Give us a call at (253) 555-0123.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                onClick={() => toggleItem(index)}
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                {openItems.includes(index) ? (
                  <ChevronUpIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              
              {openItems.includes(index) && (
                <div className="px-6 pb-5">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help Section */}
        <div className="bg-blue-900 rounded-2xl text-white p-8 mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our friendly team is standing by to answer your specific questions and help you with 
            any plumbing concerns. No question is too small!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:(253) 555-0123"
              className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Call Now: (253) 555-0123
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Contact Us Online
            </a>
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="bg-red-600 rounded-xl text-white p-6 mt-8 text-center">
          <h4 className="text-xl font-bold mb-2">🚨 Have a Plumbing Emergency?</h4>
          <p className="text-red-100 mb-4">
            Don't wait! Emergency plumbing issues can cause extensive damage. 
            We're available 24/7 with no extra fees for after-hours service.
          </p>
          <a
            href="tel:(253) 555-0123"
            className="inline-flex items-center justify-center bg-white text-red-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Emergency Line: (253) 555-0123
          </a>
        </div>
      </div>
    </section>
  );
}