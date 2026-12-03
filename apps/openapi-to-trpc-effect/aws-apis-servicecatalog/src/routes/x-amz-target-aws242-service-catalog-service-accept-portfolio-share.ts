import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptPortfolioShareInputSchema, AcceptPortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceAcceptPortfolioShare: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptPortfolioShareInputSchema))
    .output(Schema.toStandardSchemaV1(AcceptPortfolioShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
