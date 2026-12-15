import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeMathjax from 'rehype-mathjax/svg';
import remarkMath from 'remark-math';
import remarkLetteredLists from './src/plugins/remark-lettered-lists.mjs';

export default defineConfig({
  site: 'https://lvknnt.github.io',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/posts/PRNGs-survey/') })],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkLetteredLists],
      rehypePlugins: [rehypeMathjax],
    }),
  },
});
