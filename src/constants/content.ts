export type SocialLink = {
  href: string
  text: string
}

// Everything the home page says. The projects are in projects.ts.
export const CONTENT = {
  name: 'Jakub Borowy',
  role: 'Cloud, AI & Automation Engineer',
  headline: 'Turning IT\ninto solutions',
  /** [words](address) is a link. */
  intro: [
    'I automate work in Microsoft 365, SharePoint and Power Platform, and I build web apps and AI tools in Azure and on Linux servers. [Explore my projects](/projects)',
    'I look after systems and write code for them, so I like tools that are simple, safe and need no manual. I pay close attention to vulnerabilities, both in my own code and in the libraries it uses. After hours I climb and swim.',
  ],
  follow: '- Follow my work online',
  location: 'Warsaw, Poland',
  socials: [
    {
      href: 'https://github.com/Jakbor32',
      text: 'github.com/Jakbor32',
    },
    {
      href: 'https://www.linkedin.com/in/jakubborowy/',
      text: 'linkedin.com/in/jakubborowy',
    },
    {
      href: 'mailto:borowyjakub32@gmail.com',
      text: 'borowyjakub32@gmail.com',
    },
  ] satisfies SocialLink[],
}
