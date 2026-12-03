import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePortfolioShareInputSchema, DeletePortfolioShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShareRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDeletePortfolioShare: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePortfolioShareInputSchema))
    .output(Schema.toStandardSchemaV1(DeletePortfolioShareOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
