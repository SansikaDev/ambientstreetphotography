# Photographer Image Setup

## Current Setup

The hero section currently uses a placeholder image from Unsplash. To use your own photographer image:

1. **Add your image to the project:**
   - Create a `public` folder in the root directory
   - Add your photographer image (e.g., `photographer.jpg`)
   - Recommended size: 800x1000px or similar portrait orientation

2. **Update the image source in `src/components/HeroSection.tsx`:**
   
   Replace all instances of:
   ```tsx
   src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&crop=face"
   ```
   
   With:
   ```tsx
   src="/photographer.jpg"
   ```
   
   There are 4 instances to replace (main image + 3 ghost layers).

3. **Alternative: Use a CDN or image hosting service**
   - Upload your image to a service like Cloudinary, Imgur, or your own CDN
   - Replace the URL in all 4 locations

## Image Requirements

- **Format:** JPG, PNG, or WebP
- **Orientation:** Portrait (vertical) works best
- **Size:** 800-1200px width recommended
- **Subject:** Should be a photographer with a camera (matches the design aesthetic)

## Testing

After updating the image:
1. Run `npm run dev` to see changes in development
2. The ghosting effect will automatically apply to your new image

