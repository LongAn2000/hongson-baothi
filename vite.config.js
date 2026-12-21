import { defineConfig } from 'vite';

// Thiệp chạy ở gốc tên miền (base '/'). Đăng ở GitHub Pages dạng username.github.io/repo thì đổi base thành '/<tên-repo>/'.
export default defineConfig(() => ({
  base: '/',
  // Keep CSS syntax older iPhones understand, e.g. (max-width: …) instead of (width <= …).
  build: { cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14', 'ios14'] },
}));
