import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1InstallAttribution = os.postV1InstallAttribution.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ManagedShortLinksCreate = os.postV1ManagedShortLinksCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ReopenAttribution = os.postV1ReopenAttribution.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ShortLinks = os.postV1ShortLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DynamicLinkLinkStats = os.getV1DynamicLinkLinkStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
