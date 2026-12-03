import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayoutLinks = os.getPayoutLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayoutLinks = os.postPayoutLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPayoutLinksPayoutLinkId = os.getPayoutLinksPayoutLinkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPayoutLinksPayoutLinkIdCancel = os.postPayoutLinksPayoutLinkIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
