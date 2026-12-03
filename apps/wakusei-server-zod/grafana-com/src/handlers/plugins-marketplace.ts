import { os } from '@orpc/server'
import {
  MarketplaceLicenseRenewalResponseSchema,
  RenewMarketplaceLicenseRequestSchema,
} from '../components'

export const postPluginsMarketplaceLicensesRenew = os
  .route({
    method: 'POST',
    path: '/plugins-marketplace/licenses/renew',
    tags: ['plugins-marketplace'],
    summary: 'Renew a marketplace license token.',
  })
  .input(RenewMarketplaceLicenseRequestSchema)
  .output(MarketplaceLicenseRenewalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
