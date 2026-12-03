import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShopsIdStorefronts = os.getShopsIdStorefronts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShopsShopIdShippingProfiles = os.getShopsShopIdShippingProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShopsSlug = os.getShopsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShopsSlugFeedback = os.getShopsSlugFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShopsSlugFeedbackBuyer = os.getShopsSlugFeedbackBuyer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShopsSlugFeedbackSeller = os.getShopsSlugFeedbackSeller.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
