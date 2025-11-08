
export const IMAGES = [
  'https://picsum.photos/id/10/400/300',
  'https://picsum.photos/id/20/400/300',
  'https://picsum.photos/id/30/400/300',
  'https://picsum.photos/id/40/400/300',
  'https://picsum.photos/id/50/400/300',
  'https://picsum.photos/id/60/400/300',
  'https://picsum.photos/id/70/400/300',
  'https://picsum.photos/id/80/400/300',
  'https://picsum.photos/id/90/400/300',
];

export const IMAGE_OPTIMIZATION_EXPLANATION = `
Large, unoptimized images are a primary cause of slow web pages.
1.  **Lazy Loading:** Defers loading of off-screen images until the user scrolls to them. This reduces initial page load time, data usage, and memory consumption.
2.  **Modern Formats:** Using formats like WebP or AVIF provides better compression than JPEG/PNG, resulting in smaller file sizes with similar quality.
3.  **Responsive Images:** Serving different image sizes for different screen resolutions using the '<picture>' element or 'srcset' attribute ensures mobile devices download smaller, appropriate images.
`;

export const BUNDLING_EXPLANATION = `
Modern JavaScript applications can become large. Minification and bundling are standard practices handled by build tools like Vite or Webpack.
- **Minification:** Removes unnecessary characters (whitespace, comments) from code to reduce file size.
- **Bundling:** Combines multiple JavaScript/CSS files into fewer, larger files to reduce the number of HTTP requests.
- **Code Splitting:** A more advanced technique, demonstrated below. Instead of one large bundle, the code is split into smaller chunks. The initial chunk contains only what's necessary for the first view, and other chunks are loaded on demand (e.g., when a user navigates to a new route or clicks a button).
`;

export const CACHING_EXPLANATION = `
Caching stores copies of files or data, so future requests for that asset can be served faster.
- **Browser Caching:** The browser can be instructed to cache static assets (JS, CSS, images) so they aren't re-downloaded on subsequent visits. This is configured on the server.
- **Client-Side Data Caching:** As shown here, we can cache API responses in memory (e.g., in React state). When the user requests the same data again, we can serve it instantly from the cache instead of making another network request.
`;

export const RENDER_BLOCKING_EXPLANATION = `
A resource is "render-blocking" if it prevents the browser from rendering the page until it's downloaded and processed.
- **CSS:** CSS is inherently render-blocking because the browser needs to know the styles to paint the page correctly.
- **JavaScript:** By default, '<script>' tags are parser-blocking. The browser must stop parsing HTML, download, and execute the script before continuing. This can be mitigated by using 'defer' or 'async' attributes, which allow the script to be downloaded without blocking the HTML parser.
`;
