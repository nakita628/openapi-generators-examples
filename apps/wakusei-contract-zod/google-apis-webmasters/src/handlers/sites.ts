import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSites = os.getSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteUrl = os.getSitesSiteUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSitesSiteUrl = os.putSitesSiteUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSitesSiteUrl = os.deleteSitesSiteUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSitesSiteUrlSearchAnalyticsQuery = os.postSitesSiteUrlSearchAnalyticsQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesSiteUrlSitemaps = os.getSitesSiteUrlSitemaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteUrlSitemapsFeedpath = os.getSitesSiteUrlSitemapsFeedpath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSitesSiteUrlSitemapsFeedpath = os.putSitesSiteUrlSitemapsFeedpath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSitesSiteUrlSitemapsFeedpath = os.deleteSitesSiteUrlSitemapsFeedpath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
