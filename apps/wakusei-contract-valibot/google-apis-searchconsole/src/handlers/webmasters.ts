import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebmastersV3Sites = os.getWebmastersV3Sites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebmastersV3SitesSiteUrl = os.getWebmastersV3SitesSiteUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebmastersV3SitesSiteUrl = os.putWebmastersV3SitesSiteUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebmastersV3SitesSiteUrl = os.deleteWebmastersV3SitesSiteUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWebmastersV3SitesSiteUrlSearchAnalyticsQuery =
  os.postWebmastersV3SitesSiteUrlSearchAnalyticsQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebmastersV3SitesSiteUrlSitemaps = os.getWebmastersV3SitesSiteUrlSitemaps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebmastersV3SitesSiteUrlSitemapsFeedpath =
  os.getWebmastersV3SitesSiteUrlSitemapsFeedpath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebmastersV3SitesSiteUrlSitemapsFeedpath =
  os.putWebmastersV3SitesSiteUrlSitemapsFeedpath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebmastersV3SitesSiteUrlSitemapsFeedpath =
  os.deleteWebmastersV3SitesSiteUrlSitemapsFeedpath.handler(async ({ input }) => { throw new Error('Not implemented') })
