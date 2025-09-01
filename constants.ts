
import type { AspectRatio, ImageStyle } from './types';

export const IMAGE_STYLES: ImageStyle[] = [
  { name: 'واقعي', prompt: 'photorealistic, 8k, hyper-detailed, sharp focus', thumbnail: 'https://picsum.photos/seed/photorealistic/100/100' },
  { name: 'أنمي', prompt: 'anime style, vibrant colors, cinematic lighting, studio ghibli inspired', thumbnail: 'https://picsum.photos/seed/anime/100/100' },
  { name: 'فنتازيا', prompt: 'fantasy art, epic, detailed, magical, concept art', thumbnail: 'https://picsum.photos/seed/fantasy/100/100' },
  { name: 'سايبربانك', prompt: 'cyberpunk, neon lights, futuristic city, dystopian, blade runner style', thumbnail: 'https://picsum.photos/seed/cyberpunk/100/100' },
  { name: 'بسيط', prompt: 'minimalist, clean lines, simple shapes, abstract', thumbnail: 'https://picsum.photos/seed/minimalist/100/100' },
  { name: 'لوحة زيتية', prompt: 'oil painting, textured brush strokes, impressionistic', thumbnail: 'https://picsum.photos/seed/oilpainting/100/100' },
  { name: 'فن رقمي', prompt: 'digital art, vibrant, detailed illustration, smooth', thumbnail: 'https://picsum.photos/seed/digitalart/100/100' },
  { name: 'ثلاثي الأبعاد', prompt: '3D render, octane render, cinematic, hyperrealistic', thumbnail: 'https://picsum.photos/seed/3drender/100/100' },
  { name: 'ألوان مائية', prompt: 'watercolor painting, soft wash, vibrant colors, artistic, paper texture', thumbnail: 'https://picsum.photos/seed/watercolor/100/100' },
  { name: 'فن البكسل', prompt: 'pixel art, 16-bit, retro gaming style, nostalgic, sprite', thumbnail: 'https://picsum.photos/seed/pixelart/100/100' },
  { name: 'عتيق', prompt: 'vintage photograph, sepia tone, grainy, old-fashioned, 1950s style', thumbnail: 'https://picsum.photos/seed/vintage/100/100' },
];

export const ASPECT_RATIOS: AspectRatio[] = [
  { label: 'مربع (1:1)', value: '1:1' },
  { label: 'عريض (16:9)', value: '16:9' },
  { label: 'طولي (9:16)', value: '9:16' },
  { label: 'أفقي (4:3)', value: '4:3' },
  { label: 'عمودي (3:4)', value: '3:4' },
];
