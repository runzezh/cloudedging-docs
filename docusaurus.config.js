// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'CloudEdging Docs',
  tagline: 'Cloudflare configuration, deployment and plan reviews',
  favicon: 'img/favicon-32.png',
  headTags: [
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'}},
    {tagName: 'link', attributes: {rel: 'icon', sizes: '16x16', href: '/img/favicon-16.png'}},
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  url: 'https://docs.cloudedging.biz',
  baseUrl: '/',
  organizationName: 'runzezh',
  projectName: 'cloudedging-docs',
  trailingSlash: false,

  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},
  onBrokenAnchors: 'throw',
  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          breadcrumbs: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      navbar: {
        logo: {
          alt: 'CloudEdging Logo',
          src: 'img/logo-nav.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'guideSidebar',
            position: 'left',
            label: 'Docs',
          },
          {
            href: 'https://cloudedging.biz/',
            label: 'Website',
            position: 'right',
          },
          {href: 'https://cloudedging.biz/#demos', label: 'Demos', position: 'right'},
          {
            className: 'account-link',
            href: 'https://app.cloudedging.biz/login',
            label: 'Sign in',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Overview',
                to: '/',
              },
              {
                label: 'Connect Cloudflare',
                to: '/getting-started',
              },
              {label: 'Sentinel recommendations', to: '/how-sentinel-works'},
              {label: 'Compare compute', to: '/compare-compute'},
              {label: 'Deploy Shield.js', to: '/deploy-shield'},
            ],
          },
          {
            title: 'CloudEdging',
            items: [
              {label: 'Products', href: 'https://cloudedging.biz/products'},
              {label: 'Demos', href: 'https://cloudedging.biz/#demos'},
              {label: 'Dashboard', href: 'https://app.cloudedging.biz/dashboard'},
              {label: 'Support', href: 'mailto:org@cloudedging.biz'},
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} CloudEdging.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
