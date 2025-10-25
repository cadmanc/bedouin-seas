import Link from 'next/link';
import Image from 'next/image';
import businesses from '@/data/businesses.json';
import JsonLd from '@/components/JsonLd';

const business = businesses['bedouin-seas'];

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": business.name,
    "description": business.description,
    "url": business.contact.website,
    "logo": business.contact.website + business.images.logo,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.address.street,
      "addressLocality": business.address.city,
      "addressRegion": business.address.state,
      "postalCode": business.address.zipCode,
      "addressCountry": business.address.country
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": business.contact.phone,
      "email": business.contact.email,
      "contactType": "customer service"
    },
    "sameAs": [
      business.social.instagram,
      business.social.facebook,
      business.contact.website
    ],
    "areaServed": {
      "@type": "Place",
      "name": business.areaServed
    },
    "foundingDate": "2020",
    "slogan": "Sustainable Fashion & Handcrafted Ceramics"
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-blue-50 py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              {business.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              {business.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/business/bedouin-seas"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Learn More About Us
              </Link>
              <Link 
                href="/faq"
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-colors"
              >
                Frequently Asked Questions
              </Link>
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Sustainable Fashion & Handcrafted Ceramics
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  At BEDOUIN SEAS, we believe in creating beautiful, sustainable products that respect both people and the planet. Our clothing is made from organic and recycled materials, while our ceramics are handcrafted using traditional techniques with modern eco-friendly practices.
                </p>
                <p className="text-lg text-gray-700 mb-8">
                  Based in Palm Desert, California, we serve customers globally with our commitment to environmental responsibility and artisanal quality.
                </p>
                <Link 
                  href="/business/bedouin-seas"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Discover Our Story →
                </Link>
              </div>
              <div className="relative">
                <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Sustainable Clothing & Ceramics Image</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Info */}
        <section className="bg-gray-50 py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Why Choose BEDOUIN SEAS?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌱</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Sustainable Materials
                </h3>
                <p className="text-gray-700">
                  Organic cotton, recycled materials, and natural dyes for minimal environmental impact.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌍</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Global Shipping
                </h3>
                <p className="text-gray-700">
                  Carbon-neutral shipping worldwide with eco-friendly packaging.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏺</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Handcrafted Quality
                </h3>
                <p className="text-gray-700">
                  Food-safe, lead-free ceramics made with traditional techniques.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Experience Sustainable Fashion?
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Discover our collection of sustainable clothing and handcrafted ceramics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={`tel:${business.contact.phone}`}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Call {business.contact.phone}
              </a>
              <a 
                href={`mailto:${business.contact.email}`}
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}