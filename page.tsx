@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-inter: -apple-system, "Segoe UI", system-ui, Roboto, Helvetica, Arial, sans-serif;
  --font-lexend: -apple-system, "Segoe UI", system-ui, Roboto, Helvetica, Arial, sans-serif;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}

body {
  color: #0F172A;
  background: #FFFFFF;
}

.focus-ring {
  @apply outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white;
}

.container-page {
  @apply mx-auto w-full max-w-7xl px-6 lg:px-8;
}

.section-y {
  @apply py-16 md:py-24;
}
