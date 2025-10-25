import { MetadataRoute } from 'next'
import businesses from '@/data/businesses.json'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bedouinseas.com'
  
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]

  const businessPages = Object.keys(businesses).map((slug) => ({
    url: `${baseUrl}/business/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  return [...staticPages, ...businessPages]
}
