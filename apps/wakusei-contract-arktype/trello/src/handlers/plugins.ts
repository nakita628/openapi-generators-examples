import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPluginsId = os.getPluginsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPluginsId = os.putPluginsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPluginsIdPluginListings = os.postPluginsIdPluginListings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPluginsIdComplianceMemberPrivacy = os.getPluginsIdComplianceMemberPrivacy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPluginsIdPluginListingsIdListing = os.putPluginsIdPluginListingsIdListing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
