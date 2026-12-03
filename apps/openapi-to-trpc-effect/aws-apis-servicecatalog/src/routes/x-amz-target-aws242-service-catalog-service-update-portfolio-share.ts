import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePortfolioShareInputSchema, UpdatePortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioShare: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePortfolioShareInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePortfolioShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
