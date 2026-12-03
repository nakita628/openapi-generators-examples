import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePortfolioInputSchema, UpdatePortfolioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceUpdatePortfolioRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceUpdatePortfolio: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePortfolioInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePortfolioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
