/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.onlinecoursehelper.com',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://www.onlinecoursehelper.com/sitemap.xml',
    ],
  },
  generateIndexSitemap: false,
  outDir: 'out',
  trailingSlash: true,
}