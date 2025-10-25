import { notFound } from 'next/navigation';
import Link from 'next/link';
import businesses from '@/data/businesses.json';
import JsonLd from '@/components/JsonLd';
import NapBlock from '@/components/NapBlock';

interface BusinessPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return Object.keys(businesses).map((slug) => ({
    slug,
  }));
}

export default function BusinessPage({ params }: BusinessPageProps) {
  const business = businesses[params.slug as keyof typeof businesses];
  
  if (!business) {
    notFound();
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": business.name,
    "description": business.description,
    "url": business.contact.website,
    "logo": business.contact.website + business.images.logo,
    "image": business.contact.website + business.images.hero,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.address.street,
      "addressLocality": business.address.city,
      "addressRegion": business.address.state,
      "postalCode": business.address.zipCode,
      "addressCountry": business.address.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "33.7222",
      "longitude": "-116.3747"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": business.contact.phone,
      "email": business.contact.email,
      "contactType": "customer service",
      "availableLanguage": "English"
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
    "slogan": "Sustainable Fashion & Handcrafted Ceramics",
    "knowsAbout": [
      "Sustainable Fashion",
      "Handcrafted Ceramics",
      "Organic Materials",
      "Eco-friendly Manufacturing"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Sustainable Products",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Sustainable Clothing"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Handcrafted Ceramics"
          }
        }
      ]
    }
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <nav className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold text-green-600">
                {business.name}
              </Link>
              <div className="flex space-x-6">
                <Link href="/" className="text-gray-600 hover:text-gray-900">
                  Home
                </Link>
                <Link href="/faq" className="text-gray-600 hover:text-gray-900">
                  FAQ
                </Link>
              </div>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-blue-50 py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  {business.name}
                </h1>
                <p className="text-xl text-gray-700 mb-4">
                  {business.description}
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  Serving {business.areaServed}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href={`tel:${business.contact.phone}`}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Call {business.contact.phone}
                  </a>
                  <a 
                    href={`mailto:${business.contact.email}`}
                    className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold border-2 border-green-600 hover:bg-green-50 transition-colors"
                  >
                    Email Us
                  </a>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Sustainable Products Showcase</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* NAP Block */}
              <div className="lg:col-span-1">
                <NapBlock
                  name={business.name}
                  address={business.address}
                  phone={business.contact.phone}
                  email={business.contact.email}
                  mapLink={business.mapLink}
                />
              </div>

              {/* About & FAQs */}
              <div className="lg:col-span-2 space-y-12">
                {/* About Section */}
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    About {business.name}
                  </h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 mb-4">
                      Founded in 2020, BEDOUIN SEAS is a sustainable fashion and ceramic company dedicated to creating beautiful, eco-friendly products that respect both people and the planet. Our mission is to prove that style and sustainability can coexist.
                    </p>
                    <p className="text-gray-700 mb-4">
                      Based in Palm Desert, California, we serve customers globally with our commitment to environmental responsibility and artisanal quality. Every piece we create tells a story of conscious consumption and mindful manufacturing.
                    </p>
                    <p className="text-gray-700 mb-6">
                      Our clothing line features organic cotton, recycled materials, and natural dyes, while our ceramics are handcrafted using traditional techniques with modern eco-friendly practices. All products are designed to last, reducing waste and promoting a more sustainable lifestyle.
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Business Hours
                  </h3>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="space-y-2">
                      <p><strong>Weekdays:</strong> {business.hours.weekdays}</p>
                      <p><strong>Weekends:</strong> {business.hours.weekends}</p>
                      <p><strong>Holidays:</strong> {business.hours.holidays}</p>
                    </div>
                  </div>
                </div>

                {/* FAQs Section */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-6">
                    {business.faqs.map((faq, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">
                          {faq.question}
                        </h4>
                        <p className="text-gray-700">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link 
                      href="/faq"
                      className="text-green-600 hover:text-green-800 font-semibold"
                    >
                      View All FAQs →
                    </Link>
                  </div>
                </div>

                {/* Local Partners */}
                {business.localPartners && business.localPartners.length > 0 && (
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Community Partners
                    </h3>
                    <div className="space-y-2">
                      {business.localPartners.map((partner, index) => (
                        <p key={index} className="text-gray-700">
                          • {partner}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
