import { defineConfig } from 'vite';
import vinext from 'vinext';

export default defineConfig({
  plugins: [vinext()],
  ssr: {
    noExternal: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
  },
});
