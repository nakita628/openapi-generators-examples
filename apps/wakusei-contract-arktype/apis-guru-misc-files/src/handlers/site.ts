import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSite = os.getSite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSite = os.patchSite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSiteApiKeys = os.getSiteApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSiteApiKeys = os.postSiteApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSiteDnsRecords = os.getSiteDnsRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSiteIpAddresses = os.getSiteIpAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSiteTestWebhook = os.postSiteTestWebhook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSiteUsage = os.getSiteUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
