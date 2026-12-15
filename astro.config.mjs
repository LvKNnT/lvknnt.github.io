import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeMathjax from 'rehype-mathjax/svg';
import remarkMath from 'remark-math';
import remarkLetteredLists from './src/plugins/remark-lettered-lists.mjs';
import rehypeArticle from './src/plugins/rehype-article.mjs';

export default defineConfig({
  site: 'https://lvknnt.github.io',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/posts/PRNGs-survey/') })],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
    processor: unified({
      remarkPlugins: [remarkMath, remarkLetteredLists],
      rehypePlugins: [rehypeMathjax, rehypeArticle],
    }),
  },
});
