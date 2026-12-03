import { os } from '@orpc/server'

export const postPricingBundlePricing = os
  .route({
    method: 'POST',
    path: '/pricing/bundle-pricing',
    tags: ['Pricing'],
    summary: 'Bundle pricing',
    description: 'Bundle pricing',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingCompetitivePricing = os
  .route({
    method: 'POST',
    path: '/pricing/competitive-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingCostPlusPricing = os
  .route({
    method: 'POST',
    path: '/pricing/cost-plus-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingDecoyPricing = os
  .route({
    method: 'POST',
    path: '/pricing/decoy-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingOddPricing = os
  .route({
    method: 'POST',
    path: '/pricing/odd-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingPenetrationPricing = os
  .route({
    method: 'POST',
    path: '/pricing/penetration-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingPriceElasticityOfDemand = os
  .route({
    method: 'POST',
    path: '/pricing/price-elasticity-of-demand',
    tags: ['Pricing'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
