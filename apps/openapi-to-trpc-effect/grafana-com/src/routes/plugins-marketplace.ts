import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MarketplaceLicenseRenewalResponseSchema,
  RenewMarketplaceLicenseRequestSchema,
} from '../components'

const t = initTRPC.create()

export const pluginsMarketplaceRouter = t.router({
  postPluginsMarketplaceLicensesRenew: t.procedure
    .input(Schema.toStandardSchemaV1(RenewMarketplaceLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(MarketplaceLicenseRenewalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
