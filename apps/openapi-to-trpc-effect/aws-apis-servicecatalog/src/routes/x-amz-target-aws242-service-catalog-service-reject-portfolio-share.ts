import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RejectPortfolioShareInputSchema, RejectPortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceRejectPortfolioShare: t.procedure
    .input(Schema.toStandardSchemaV1(RejectPortfolioShareInputSchema))
    .output(Schema.toStandardSchemaV1(RejectPortfolioShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
