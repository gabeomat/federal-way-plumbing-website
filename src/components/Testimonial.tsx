import { StarIcon } from '@heroicons/react/24/solid';
import { getReviewSchema } from '@/lib/schema';

const testimonials = [
  {
    content: "Fast, professional service right here in Federal Way. Fixed our water heater same day and explained everything clearly. No hidden fees and great warranty. Highly recommend!",
    author: "Sarah M.",
    location: "Twin Lakes, Federal Way",
    service: "Water Heater Installation",
    rating: 5
  },
  {
    content: "They understand waterfront properties! Fixed our marina condo's water heater with parts that can handle the salt air. No other plumber mentioned that important detail.",
    author: "Janet L.",
    location: "Des Moines Marina",
    service: "Emergency Repair",
    rating: 5
  },
  {
    content: "These guys know Federal Way plumbing inside and out. Had tree roots in our sewer line and they knew exactly how to fix it. Great local company with fair pricing.",
    author: "Mike R.",
    location: "Woodmont, Federal Way",
    service: "Sewer Line Repair",
    rating: 5
  },
  {
    content: "Our well pump failed during a family gathering. They came out to our rural Auburn property same day and had us back up and running quickly. True professionals.",
    author: "Susan K.",
    location: "Lake Holm, Auburn",
    service: "Well Pump Service",
    rating: 5
  },
  {
    content: "Called during the ice storm last winter when our pipes froze. They came out same day despite the weather and prevented major damage. Available when you need them most.",
    author: "Linda K.",
    location: "Adelaide, Federal Way",
    service: "Emergency Plumbing",
    rating: 5
  },
  {
    content: "After the flooding last winter, they helped us upgrade our basement plumbing to prevent future issues. They know Auburn's challenges and how to solve them permanently.",
    author: "Mike D.",
    location: "East Auburn",
    service: "Flood Damage Repair",
    rating: 5
  }
];

export default function Testimonial() {
  // Generate review schema
  const reviewSchema = getReviewSchema([
    {
      author: "Sarah M.",
      rating: 5,
      reviewBody: "Fast, professional service right here in Federal Way. Fixed our water heater same day and explained everything clearly. No hidden fees and great warranty. Highly recommend!",
      datePublished: "2024-01-15",
      location: "Twin Lakes, Federal Way"
    },
    {
      author: "Janet L.",
      rating: 5,
      reviewBody: "They understand waterfront properties! Fixed our marina condo's water heater with parts that can handle the salt air. No other plumber mentioned that important detail.",
      datePublished: "2024-01-20",
      location: "Des Moines Marina"
    },
    {
      author: "Mike R.",
      rating: 5,
      reviewBody: "These guys know Federal Way plumbing inside and out. Had tree roots in our sewer line and they knew exactly how to fix it. Great local company with fair pricing.",
      datePublished: "2024-01-25",
      location: "Woodmont, Federal Way"
    }
  ]);

  return (
    <section className="bg-white py-16">
      {/* Review Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema)
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Don't just take our word for it. Here's what Federal Way and South King County residents 
            have to say about our plumbing services.
          </p>
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="h-6 w-6 text-yellow-400" />
              ))}
            </div>
            <span className="text-lg font-semibold text-gray-700">4.9/5 Stars</span>
            <span className="text-gray-500">•</span>
            <span className="text-lg font-semibold text-gray-700">800+ Reviews</span>
          </div>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {/* Star Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-gray-700 mb-4 leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              {/* Author Info */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-blue-600">{testimonial.service}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-blue-900 rounded-2xl text-white p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">15+</div>
              <div className="text-blue-200">Years Serving Federal Way</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">800+</div>
              <div className="text-blue-200">Five-Star Reviews</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">24/7</div>
              <div className="text-blue-200">Emergency Response</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-blue-200">Satisfaction Guaranteed</div>
            </div>
          </div>
        </div>

        {/* Review Platforms */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Find us on these review platforms:</p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">G</span>
              </div>
              <div>
                <div className="font-semibold">Google</div>
                <div className="text-sm text-gray-600 flex items-center">
                  <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                  4.9/5 (542 reviews)
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">Y</span>
              </div>
              <div>
                <div className="font-semibold">Yelp</div>
                <div className="text-sm text-gray-600 flex items-center">
                  <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                  4.8/5 (189 reviews)
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <div>
                <div className="font-semibold">Angie's List</div>
                <div className="text-sm text-gray-600 flex items-center">
                  <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                  A+ Rating (89 reviews)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Join Our Satisfied Customers?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Experience the same professional service and quality workmanship that has earned us 
            800+ five-star reviews throughout Federal Way and South King County.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:(253) 555-0123"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Call Now: (253) 555-0123
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors"
            >
              Schedule Service Online
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}