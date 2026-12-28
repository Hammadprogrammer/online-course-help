/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.classtakerservice.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://www.classtakerservice.com/sitemap.xml',
    ],
  },
  generateIndexSitemap: false,
  outDir: 'out',
  trailingSlash: true,
}