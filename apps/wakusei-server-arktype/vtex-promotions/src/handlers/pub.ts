import { os } from '@orpc/server'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

export const postPubBundles = os
  .route({
    method: 'POST',
    path: '/pub/bundles',
    tags: ['Bundles'],
    summary: 'Calculate discounts and taxes (Bundles)',
    description: 'Calculate discounts and taxes',
  })
  .input(CalculatediscountsandtaxesBundlesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
