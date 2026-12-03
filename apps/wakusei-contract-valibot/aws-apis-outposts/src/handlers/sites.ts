import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSites = os.getSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSites = os.postSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteId = os.getSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSitesSiteId = os.deleteSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSitesSiteId = os.patchSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteIdAddressAddressType = os.getSitesSiteIdAddressAddressType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSitesSiteIdAddress = os.putSitesSiteIdAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSitesSiteIdRackPhysicalProperties =
  os.patchSitesSiteIdRackPhysicalProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
