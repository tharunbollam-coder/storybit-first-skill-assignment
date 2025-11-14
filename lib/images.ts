// OMDB returns full image URLs, so we can return them as-is
export const buildImageUrl = (path: string | null, _size?: string) => {
  if (!path) return '/placeholder-movie.jpg'; // Fallback image
  return path;
};

export default buildImageUrl;
