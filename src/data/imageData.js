/**
 * Image Data Generator for Breakcore Visualizer
 * Generates 2000 unique image URLs using placeholder services
 * Keywords are based on stochastic processes and probability theory
 */

export const KEYWORDS = [
  'markov chain state transition diagram',
  'stochastic matrix rows and columns',
  'random walk jagged path graph',
  'brownian motion particle diffusion',
  'poisson process timeline dots',
  'exponential distribution decay curve',
  'queueing theory waiting line',
  'gamma distribution density plot',
  'martingale stock market chart',
  'gamblers ruin probability tree',
  'galton watson branching process',
  'population extinction graph',
  'normal distribution bell curve',
  'ito calculus stochastic integral',
  'geometric brownian motion finance',
  'mean reverting ornstein uhlenbeck',
  'chapman kolmogorov equation',
  'recurrence and transience states',
  'random variable filtration concept',
  'law of large numbers limit',
  'conditional expectation formula',
  'stationary distribution equilibrium',
  'ergodic theorem time average',
  'first passage hitting time',
  'birth death process chain'
];

// Simple seeded random for consistent shuffling
function seededRandom(seed) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

/**
 * Generate 2000 image URLs distributed across keywords
 * Using multiple placeholder services for variety
 */
export function generateImagePlaylist(count = 2000) {
  const playlist = [];

  for (let i = 0; i < count; i++) {
    // Distribute keywords randomly but evenly
    const keywordIndex = Math.floor(seededRandom(i * 7) * KEYWORDS.length);
    const keyword = KEYWORDS[keywordIndex];

    // URL encode the keyword for safe URL usage
    const encodedKeyword = encodeURIComponent(keyword.replace(/\s+/g, ','));

    // Use multiple services for variety, with lock parameter for cache busting
    const serviceIndex = i % 3;
    let url;

    switch (serviceIndex) {
      case 0:
        // LoremFlickr with keyword search
        url = `https://loremflickr.com/800/600/${encodedKeyword}?lock=${i}`;
        break;
      case 1:
        // Picsum for abstract photos (random but seeded)
        url = `https://picsum.photos/seed/${i}/800/600`;
        break;
      case 2:
        // LoremFlickr with different aspect for variety
        url = `https://loremflickr.com/800/600/abstract,math,science?lock=${i + 10000}`;
        break;
      default:
        url = `https://loremflickr.com/800/600/${encodedKeyword}?lock=${i}`;
    }

    playlist.push({
      id: i,
      url,
      keyword,
      keywordIndex
    });
  }

  return playlist;
}

/**
 * Pre-generate the full playlist on module load
 */
export const IMAGE_PLAYLIST = generateImagePlaylist(2000);

/**
 * Get a random subset for preloading (to avoid loading all 2000 at once)
 */
export function getPreloadBatch(startIndex, batchSize = 50) {
  const endIndex = Math.min(startIndex + batchSize, IMAGE_PLAYLIST.length);
  return IMAGE_PLAYLIST.slice(startIndex, endIndex);
}

/**
 * Get a random keyword for text overlay
 */
export function getRandomKeyword() {
  return KEYWORDS[Math.floor(Math.random() * KEYWORDS.length)];
}

export default IMAGE_PLAYLIST;
