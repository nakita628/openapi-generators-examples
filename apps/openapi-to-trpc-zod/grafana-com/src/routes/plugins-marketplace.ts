import { initTRPC, TRPCError } from '@trpc/server'
import {
  MarketplaceLicenseRenewalResponseSchema,
  RenewMarketplaceLicenseRequestSchema,
} from '../components'

const t = initTRPC.create()

export const pluginsMarketplaceRouter = t.router({
  postPluginsMarketplaceLicensesRenew: t.procedure
    .input(RenewMarketplaceLicenseRequestSchema)
    .output(MarketplaceLicenseRenewalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
