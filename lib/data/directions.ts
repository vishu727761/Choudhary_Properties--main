import { DirectionData } from '../types';

export const directions: Record<string, DirectionData> = {
  N: {
    id: 'N',
    name: 'North Facing',
    architecturalStyle: 'Open & Inviting',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
    benefits: [
      'Associated with Kubera, the Lord of Wealth',
      'Abundant diffused natural light throughout the day',
      'Ideal for home offices and business owners',
      'Creates a calm, cooling indoor environment',
      'Considered the most auspicious direction in Vastu'
    ],
    idealBuyerProfile: 'Entrepreneurs, Finance Professionals, and Visionaries',
    description: 'A North-facing home acts as a magnet for prosperity and new opportunities. Governed by the element of water, it brings fluidity and clarity to life.'
  },
  E: {
    id: 'E',
    name: 'East Facing',
    architecturalStyle: 'Radiant & Energizing',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80',
    benefits: [
      'Captures the vital morning rays of the sun',
      'Associated with Indra, promoting leadership',
      'Enhances positive energy and vitality',
      'Perfect for early risers and spiritual practitioners',
      'Natural purification of indoor air quality'
    ],
    idealBuyerProfile: 'Leaders, Artists, and Health-conscious Families',
    description: 'Welcoming the morning sun, East-facing homes represent fresh beginnings and vibrant health. The direct sunlight acts as a natural energizer for all inhabitants.'
  },
  W: {
    id: 'W',
    name: 'West Facing',
    architecturalStyle: 'Warm & Grounding',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80',
    benefits: [
      'Associated with Varuna, bringing fulfillment',
      'Spectacular sunset views',
      'Warm evenings ideal for social gatherings',
      'Promotes stability in relationships',
      'Excellent for long-term investments'
    ],
    idealBuyerProfile: 'Socialites, Media Professionals, and Large Families',
    description: 'Often misunderstood, West-facing homes are powerhouses of social energy and relationship harmony. They offer stunning evening light and a deeply grounding atmosphere.'
  },
  S: {
    id: 'S',
    name: 'South Facing',
    architecturalStyle: 'Bold & Protective',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80',
    benefits: [
      'Governed by Yama, offering supreme protection',
      'Maximum sunlight duration during winter',
      'Strong, resilient structural energy',
      'Excellent for manufacturing and industrial success',
      'Promotes courage and confidence'
    ],
    idealBuyerProfile: 'Industrialists, Security Personnel, and Strong Personalities',
    description: 'South-facing properties exude bold, protective energy. When properly aligned with Vastu principles, they bring unparalleled fame, courage, and business success.'
  }
};
