import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPricingBundlePricing = os.postPricingBundlePricing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPricingCompetitivePricing = os.postPricingCompetitivePricing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPricingCostPlusPricing = os.postPricingCostPlusPricing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPricingDecoyPricing = os.postPricingDecoyPricing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPricingOddPricing = os.postPricingOddPricing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPricingPenetrationPricing = os.postPricingPenetrationPricing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPricingPriceElasticityOfDemand = os.postPricingPriceElasticityOfDemand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
