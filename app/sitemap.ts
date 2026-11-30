import type { MetadataRoute } from 'next';

const siteUrl = 'https://psirobertamenezes.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: 'monthly',
      priority: 1,
      images: [
        `${siteUrl}/images/hero-image2.webp`,
        `${siteUrl}/images/sobre-image-1.webp`,
        `${siteUrl}/images/sobre-image-2.webp`,
        `${siteUrl}/images/sobre-image-3.webp`,
        `${siteUrl}/images/sobre-image-4.webp`,
      ],
    },
  ];
}
