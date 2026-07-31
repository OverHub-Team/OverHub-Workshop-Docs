import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';
import { House,Book } from 'lucide-react';


export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
          {
            icon: <House />,
            text: 'OverHub',
            url: 'https://overhub.cn',
            // secondary items will be displayed differently on navbar
            secondary: false,
          },
          {
            icon: <Book />,
            text: '文档首页',
            url: '/docs',
            // secondary items will be displayed differently on navbar
            secondary: false,
          },
        ],

  };
}
