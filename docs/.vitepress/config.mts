import { defineConfig } from 'vitepress'

export default defineConfig({
  base: process.env.VITEPRESS_BASE || '/',
  title: 'hv.io.vn',
  description: 'Documentation for the hv.io.vn homelab infrastructure and github.com/hviovn projects.',
  lang: 'en-US',
  lastUpdated: true,
  cleanUrls: true,
  ignoreDeadLinks: [/^http:\/\/.*\.server\.home/],

  head: [
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
  ],

  themeConfig: {
    siteTitle: 'hv.io.vn Docs',

    nav: [
      { text: 'Overview', link: '/overview' },
      { text: 'Infrastructure', link: '/infrastructure/' },
      { text: 'Projects', link: '/projects/' },
      { text: 'About', link: '/about' },
      {
        text: 'Links',
        items: [
          { text: 'hv.io.vn', link: 'https://hv.io.vn' },
          { text: 'github.com/hviovn', link: 'https://github.com/hviovn' },
          { text: 'github.com/kreier/home-hviovn', link: 'https://github.com/kreier/home-hviovn' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Overview', link: '/overview' },
          { text: 'About hv.io.vn', link: '/about' },
        ],
      },
      {
        text: 'Infrastructure',
        items: [
          { text: 'Lab Overview', link: '/infrastructure/' },
          { text: 'Triple-GPU server.home', link: '/infrastructure/server-home' },
          { text: 'Raspberry Pi 4 (pi4.hv.io.vn)', link: '/infrastructure/pi4' },
          { text: 'Setup & Local Development', link: '/infrastructure/setup' },
        ],
      },
      {
        text: 'Projects (hviovn)',
        items: [
          { text: 'All Repositories', link: '/projects/' },
          { text: 'solarmeter', link: '/projects/solarmeter' },
          { text: 'diary-statistic', link: '/projects/diary-statistic' },
          { text: 'web-editor', link: '/projects/web-editor' },
          { text: 'new-vocabulary', link: '/projects/new-vocabulary' },
          { text: 'hien-travel', link: '/projects/hien-travel' },
          { text: 'hello-world', link: '/projects/hello-world' },
        ],
      },
      {
        text: 'Forked Projects',
        items: [
          { text: 'timeline', link: '/projects/timeline' },
          { text: 'benchmark', link: '/projects/benchmark' },
          { text: 'nbench', link: '/projects/nbench' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/hviovn' },
    ],

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/kreier/home-hviovn/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    footer: {
      message: 'Built with VitePress · Powered by Vite',
      copyright: 'MIT License · hv.io.vn (Hưng Vượng 1, Ho Chi Minh City)',
    },
  },
})
